"""Render Kissa's original porcelain and stoneware models with Blender 5."""
import bpy, math, sys
from mathutils import Vector
from pathlib import Path
from math import pi, sin, cos
root=Path(__file__).resolve().parent
def shader(label,color,rough=.22,metal=0,glass=0):
    m=bpy.data.materials.new(label)
    m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF')
    for k,v in [('Base Color',(*color,1)),('Roughness',rough),('Metallic',metal),('Transmission Weight',glass),('IOR',1.46)]:
        bs.inputs[k].default_value=v
    return m
def mesh(n,verts,faces,m):
    obj=bpy.data.meshes.new(n)
    obj.from_pydata(verts,[],faces)
    obj.update()
    v=bpy.data.objects.new(n,obj)
    bpy.context.collection.objects.link(v)
    obj.materials.append(m)
    for poly in obj.polygons:poly.use_smooth=True
    return v
def lathe(n,pts,m):
    N=128
    V=[(r*cos(2*pi*j/N),r*sin(2*pi*j/N),z) for r,z in pts for j in range(N)]
    F=[(a*N+j,a*N+(j+1)%N,(a+1)*N+(j+1)%N,(a+1)*N+j) for a in range(len(pts)-1) for j in range(N)]
    o=mesh(n,V,F,m)
    s=o.modifiers.new('glaze','SUBSURF')
    s.levels=s.render_levels=2
    return o
def liquid(r,z,m):
    lathe('drink',[(0,z-.05),(.94*r,z-.05),(r,z-.05),(r,z+.022),(.992*r,z+.016),(.97*r,z),(.94*r,z),(0,z)],m)
def tube(points,r,mat):
    c=bpy.data.curves.new('loop','CURVE')
    c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.resolution_u=26
    s=c.splines.new('BEZIER');s.bezier_points.add(len(points)-1)
    for b,point in zip(s.bezier_points,points):
        b.co=point
        b.handle_left_type=b.handle_right_type='AUTO'
    ob=bpy.data.objects.new('handle',c);bpy.context.collection.objects.link(ob);ob.data.materials.append(mat)
def orient(o,t=(0,0,.6)):
    o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def area(x,y,z,p,s,col):
    bpy.ops.object.light_add(type='AREA',location=(x,y,z))
    o=bpy.context.object;o.data.energy=p;o.data.color=col;o.data.shape='DISK';o.data.size=s;orient(o)
def render(kind):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene
    sc.render.engine='CYCLES';sc.cycles.samples=55;sc.cycles.use_denoising=True
    sc.render.resolution_x=560;sc.render.resolution_y=440;sc.render.resolution_percentage=100
    sc.render.film_transparent=True
    sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
    sc.world=bpy.data.worlds.new('Light')
    sc.world.use_nodes=True
    sc.world.node_tree.nodes.get('Background').inputs[0].default_value=(.46,.52,.61,1)
    bpy.ops.object.camera_add(location=(3,-8,6.4))
    sc.camera=bpy.context.object;orient(sc.camera,(0,0,.48))
    sc.camera.data.type='ORTHO';sc.camera.data.ortho_scale=3.95
    area(-4,-4,7,625,4.5,(1,.94,.88))
    area(2,4,4,475,3,(1,.96,.92))
    area(4,-3,1,95,3,(.78,.86,1))
    white=shader('Milky glaze',(.87,.85,.80),.17)
    clay=shader('Celadon',(.124,.285,.225),.27)
    blue=shader('Prussian blue',(.032,.087,.21))
    if kind=='water':
        glass=shader('Glass',(.84,.95,1),.08,0,.96)
        lathe('Glass',[(0,0),(.58,0),(.65,.02),(.67,.07),(.79,1.72),(.79,1.77),(.75,1.77),(.74,1.72),(.62,.18),(.55,.16),(0,.16)],glass)
        liquid(.73,1.30,shader('Cool water',(.28,.57,.76),.08,0,.8))
    if kind=='tea':
        lathe('Bowl',[(0,0),(.51,0),(.54,.02),(.54,.12),(.55,.14),(.77,.25),(.89,.46),(.97,1.12),(.96,1.16),(.9,1.16),(.86,1.05),(.73,.32),(.52,.19),(0,.19)],clay)
        liquid(.893,1.04,shader('Sencha',(.275,.36,.068),.16))
        for h in [.89,.94,.97]:lathe('Ring',[(.946,h),(.949,h+.012)],white)
    if kind=='coffee':
        lathe('Plate',[(0,0),(.72,0),(.82,.02),(1.38,.08),(1.60,.16),(1.63,.20),(1.62,.23),(1.55,.24),(1.36,.19),(.96,.11),(.72,.11),(.69,.08),(.50,.08),(0,.08)],white)
        lathe('Cup',[(0,.09),(.5,.09),(.53,.1),(.54,.17),(.56,.22),(.82,.3),(.98,.63),(1.018,1.19),(1.018,1.24),(.995,1.269),(.947,1.269),(.926,1.245),(.88,.58),(.63,.23),(0,.23)],white)
        tube([(.94,0,1.04),(1.32,0,1.15),(1.46,0,1.00),(1.35,0,.7),(.85,0,.46)],.089,white)
        liquid(.94,1.157,shader('Crema',(.27,.077,.019),.25))
        lathe('Rim',[(.876,1.160),(.905,1.17),(.929,1.17)],shader('Dark roast',(.139,.045,.008)))
        foam=shader('Foam',(.99,.86,.65),.36)
        for i in range(5):
            a=.71-i*.103
            pts=[]
            for j in range(100):
                t=2*pi*j/100
                u=a*sin(t)**3
                v=a*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/16+i*.091-.04
                pts.append((u*.97-v*.23,v*.97+u*.23,1.157+i*.0008))
            if i<4:tube(pts,.012+i*.002,foam)
            else:mesh('Milk heart',pts,[tuple(range(100))],foam)
        tube([(.145,-.7,1.16),(.05,-.2,1.16),(-.09,.39,1.16)],.022,foam)
    sc.render.filepath=str(root/(kind+'.png'));bpy.ops.render.render(write_still=True)
for kind in ['coffee','tea','water']:render(kind)
