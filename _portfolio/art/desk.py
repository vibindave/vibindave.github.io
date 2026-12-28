import bpy, math, sys, os
from math import sin,cos,pi,radians as rad
from mathutils import Vector
os.chdir(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
C=bpy.context; S=C.scene; O=bpy.ops
def hx(rgb):
 return tuple(((int(rgb[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4))+(1,)
def mat(name,col,r=.34,metal=0,emit=0):
 m=bpy.data.materials.new(name);m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF')
 for k,v in [('Base Color',hx(col)),('Roughness',r),('Metallic',metal),('Emission Color',hx(col)),('Emission Strength',emit)]:bs.inputs[k].default_value=v
 return m
shell=mat('Chalk','d0d8fa',.3);mist=mat('Porcelain','f7f6ff',.27);bezel=mat('Frost','b7bfe3');side=mat('Casing','818fd5')
navy=mat('Keyshade','1a2356');black=mat('Graphite','101434',.21);dark=mat('Grille','394388')
blue=mat('Periwinkle','4754ef',.27);ltblue=mat('Cornflower','7b93ff');slate=mat('Lettering','303880');orange=mat('Tangerine','ff6e10',.26)
yellow=mat('Sunflower','ff9e00',.3);gold=mat('Butter','ffb302');eye=mat('Eyes','180f20',.12);shine=mat('Shine','ffffff',emit=.45)
mint=mat('Power','02e6ac',emit=1.1);code=mat('Code','70cdff',.22,0,1.18);slash=mat('Slash','9a84ff',.25,0,.85)
screen=mat('Glass','101840',.2,.17)
def done(o,m,rot=None,name=None):
 if name:o.name=name
 if rot:o.rotation_euler=tuple(rad(r) for r in rot)
 if m:o.data.materials.append(m)
 return o
def bevel(o,amount,segs=5):
 if amount:
  b=o.modifiers.new('Edges','BEVEL');b.width=amount;b.segments=segs;b.harden_normals=True
  n=o.modifiers.new('Normals','WEIGHTED_NORMAL');n.keep_sharp=True
def box(x,y,z,w,d,h,b,m,rot=None,name=None):
 O.mesh.primitive_cube_add(size=1,location=(x,y,z));o=C.object;o.dimensions=(w,d,h)
 O.object.transform_apply(location=False,rotation=False,scale=True);bevel(o,b,8 if b>.1 else 4);return done(o,m,rot,name)
def ball(x,y,z,w,d,h,m,rot=None):
 O.mesh.primitive_uv_sphere_add(segments=40,ring_count=24,radius=1,location=(x,y,z))
 o=C.object;o.scale=(w/2,d/2,h/2)
 for p in o.data.polygons:p.use_smooth=True
 return done(o,m,rot)
def cyl(x,y,z,r,d,m,b=.008,rot=None,r2=None):
 O.mesh.primitive_cone_add(vertices=64,radius1=r,radius2=r2 or r,depth=d,location=(x,y,z))
 o=C.object;bevel(o,b)
 return done(o,m,rot)
def path(pts,r,m,mode='BEZIER'):
 cu=bpy.data.curves.new('curve','CURVE');cu.dimensions='3D';cu.resolution_u=14;cu.bevel_depth=r;cu.bevel_resolution=4;cu.use_fill_caps=True
 sp=cu.splines.new(mode)
 if mode=='BEZIER':
  sp.bezier_points.add(len(pts)-1)
  for a,pos in zip(sp.bezier_points,pts):a.co=pos;a.handle_left_type='AUTO';a.handle_right_type='AUTO'
 else:
  sp.points.add(len(pts)-1)
  for a,pos in zip(sp.points,pts):a.co=(*pos,1)
 ob=bpy.data.objects.new('stroke',cu);C.collection.objects.link(ob);return done(ob,m)
def label(st,x,y,z,size,m,rot=(90,0,0),depth=.001):
 cu=bpy.data.curves.new('letter','FONT');cu.body=st;cu.size=size;cu.extrude=depth;cu.align_x='CENTER';cu.align_y='CENTER';cu.space_character=1.14
 ob=bpy.data.objects.new('label',cu);C.collection.objects.link(ob);ob.location=(x,y,z);return done(ob,m,rot)
def panel(x,y,z,w,d,h,b,bev,m):
 pts=[];N=10
 for q in range(4):
  for n in range(N+1):
   t=q*pi/2+n*pi/(2*N)
   pts.append(((w/2-b)*(1 if q in (0,3) else -1)+b*cos(t),(h/2-b)*(1 if q<2 else -1)+b*sin(t)))
 L=len(pts);v=[(i,j,k) for j in [-d/2,d/2] for i,k in pts]
 f=[tuple(range(L)),tuple(reversed(range(L,2*L)))]+[(n,n+L,L+(n+1)%L,(n+1)%L) for n in range(L)]
 me=bpy.data.meshes.new('rounded');me.from_pydata(v,[],f);ob=bpy.data.objects.new('panel',me);C.collection.objects.link(ob);ob.location=(x,y,z);bevel(ob,bev);return done(ob,m)
# Compact personal computer, separate foot, power supply and case
box(0,.16,.135,2.98,2.04,.25,.12,blue)
box(0,.16,.30,3.18,2.15,.24,.11,bezel)
box(0,.13,.449,3.06,2.09,.13,.06,navy)
box(0,.44,1.94,3.45,2.18,3.02,.30,side)
box(0,.10,1.94,3.63,1.84,3.07,.24,shell)
box(0,-.702,1.94,3.63,.44,3.07,.202,blue)
box(0,-.855,1.94,3.72,.67,3.14,.291,mist)
panel(0,-1.168,2.107,3.285,.18,2.267,.277,.078,bezel)
panel(0,-1.254,2.107,3.121,.152,2.119,.263,.057,navy)
panel(0,-1.323,2.107,2.97,.094,1.981,.228,.046,screen)
# Code symbol in hand-built rounded strokes
Y=-1.385
for pts,m in [([(-.526,2.496),(-.937,2.119),(-.526,1.742)],code),([(.526,2.496),(.937,2.119),(.526,1.742)],code),([(.186,2.719),(-.186,1.519)],slash)]:
 coords=[(u,Y,v) for u,v in pts]
 path(coords,.089,m,'POLY')
 for point in coords:ball(*point,.178,.178,.178,m)
# Front panel
for i in range(8):
 panel(-1.389+i*.102,-1.191,.728,.051,.016,.235,.025,.006,dark)
panel(.80,-1.193,.769,1.36,.035,.118,.059,.013,bezel)
panel(.80,-1.224,.77,1.29,.032,.071,.035,.009,black)
panel(1.243,-1.203,.60,.33,.065,.088,.042,.025,blue)
cyl(.023,-1.209,.745,.057,.095,mint,.023,(90,0,0))
for i in range(5):
 for j in range(2):
  box(1.813,-.259+j*.508,2.754-i*.093,.023,.37,.048,.010,dark)
for i in range(10):
 box(1.812,-.36+i*.102,.894,.018,.051,.367,.008,slate)
box(1.816,.493,1.556,.025,.457,.483,.011,blue)
for i in range(4):
 cyl(1.837,.369+i%2*.232,1.436+i//2*.233,.037,.046,mist,.012,(0,90,0))
# Rear cooling vents, connectors and owner's badge
panel(0,1.535,1.868,2.94,.08,2.38,.12,.03,bezel)
for row in range(7):
 for col in range(3):panel((col-1)*.874,1.582,2.19+.099*row,.683,.03,.048,.02,.008,slate)
panel(0,1.59,1.568,1.39,.05,.62,.1,.018,blue)
label('VIBIN',0,1.622,1.58,.28,mist,(90,0,180))
for i in range(3):
 panel(-.86+i*.475,1.589,1.024,.339,.076,.186,.038,.018,navy)
 panel(-.86+i*.475,1.636,1.024,.264,.027,.113,.018,.01,ltblue)
# Rubber duck
def duck():
 x=.59;y=-.18
 ball(x,y,3.842,1.028,1.14,.76,yellow,(-5,0,0))
 ball(x,y-.27,4.298,.92,.9,.88,gold)
 ball(x,y+.43,3.996,.587,.56,.387,yellow,(27,0,0))
 for sign in [-1,1]:
  ball(x+sign*.45,y+.045,3.866,.22,.748,.412,gold,(15,0,0))
  ball(x+sign*.242,y-.636,4.344,.119,.092,.129,eye)
  ball(x+sign*.242+.017,y-.68,4.371,.029,.022,.029,shine)
 ball(x,y-.719,4.185,.548,.373,.164,orange,(3,0,0))
 ball(x,y-.709,4.118,.47,.278,.103,orange,(3,0,0))
duck()
# Compact keyboard
kx=-.27;ky=-2.295
box(kx,ky,.122,3.31,1.196,.219,.104,blue)
box(kx,ky,.197,3.345,1.207,.216,.102,shell)
box(kx,ky,.294,3.113,1.038,.064,.032,slate)
for i,units in enumerate([[1]*12,[1.4]+[1]*9+[1.6],[1.75]+[1]*8+[2.25],[1.2,1,1,5.8,1,1,1]]):
 cur=kx-1.5
 for j,u in enumerate(units):
  x=cur+u*.125;cur+=u*.25
  m=(orange if (i,j)==(0,0) or (i==2 and u>2) else blue if (i==3 and u>4) or i==0 and j>8 else ltblue if (j==0 or j==len(units)-1 or i==3) else mist)
  box(x,ky+.375-i*.25,.387,.25*u-.026,.224,.163,.041,m)
# Mouse and wired details
ball(2.13,-1.718,.15,.696,.99,.298,blue,(0,0,9))
ball(2.13,-1.728,.192,.694,.99,.395,mist,(0,0,9))
ball(2.091,-1.563,.371,.085,.215,.075,blue,(-8,0,9))
path([(2.065,-1.23,.102),(2.006,-.972,.066),(2.226,-.6,.066),(2.579,-.004,.065),(2.305,.98,.064),(1.421,1.7,.068),(.78,1.768,.193),(.748,1.562,.91)],.041,blue)
path([(-1.303,-1.758,.133),(-1.398,-1.399,.069),(-1.71,-1.153,.069),(-1.803,-.615,.07),(-1.045,.034,.146)],.038,blue)
# Potted succulent
x=-2.56;y=-.92
cyl(x,y,.39,.36,.755,blue,.062,r2=.475)
cyl(x,y,.737,.484,.145,ltblue,.043)
cyl(x,y,.811,.423,.021,navy)
leaf=mat('Green','24bb87',.36);lime=mat('Lime','71d882');pine=mat('Forest','008764')
for i in range(9):
 a=i*math.pi*2/9;h=[.62,.76,.57][i%3]
 ball(x+.245*sin(a),y-.245*cos(a),.782+h*.35,.22,.322,h,[leaf,lime,pine][i%3],(45,0,i*40))
for i in range(5):
 a=i*math.pi*2/5
 ball(x+.116*sin(a),y-.116*cos(a),1.223,.254,.323,.944,[leaf,lime][i%2],(16,0,i*72))
ball(x,y,1.242,.205,.232,1.103,leaf)
# light and camera
def aim(ob,target):ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()
def light(loc,en,size,color):
 O.object.light_add(type='AREA',location=loc);ob=C.object;ob.data.energy=en;ob.data.shape='DISK';ob.data.size=size;ob.data.color=color;aim(ob,(0,0,1.7))
light((-4,-5,8),610,5.2,(1,.905,.859))
light((4,-4,5.8),326,4.5,(.741,.835,1))
light((2,4,7),915,3.4,(.81,.89,1))
S.world=bpy.data.worlds.new('Studio');S.world.use_nodes=True
bg=S.world.node_tree.nodes.get('Background');bg.inputs['Color'].default_value=(.58,.66,1,1);bg.inputs["Strength"].default_value=.47
O.object.camera_add();cam=C.object;S.camera=cam;cam.data.type='ORTHO'
S.render.engine='CYCLES';S.cycles.max_bounces=4;S.cycles.samples=8;S.cycles.use_denoising=False
S.render.film_transparent=True;S.render.resolution_percentage=100
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - High Contrast'
S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.view_settings.look='AgX - High Contrast'
def pose(theta):
 target=Vector((-.16,-.44,1.89))
 cam.location=target+Vector((13*sin(rad(theta)),-13*cos(rad(theta)),5.18));aim(cam,target)
 cam.data.ortho_scale=6.79
def setup(width,theta,samples):
 S.render.resolution_x=width;S.render.resolution_y=int(width*.91666);S.cycles.samples=samples;pose(theta)
def render(name):
 S.render.filepath=os.path.abspath(name+'.png')
 bpy.ops.render.render(write_still=True)
S.render.use_persistent_data=True
setup(1296,28,36)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('vibin.blend'),compress=True)
S.render.image_settings.file_format='WEBP';S.render.image_settings.color_mode='RGBA';S.render.image_settings.quality=87
prefix='../../vdd/scene/'
def frame(name):
 S.render.filepath=prefix+name+'.webp'
 if not os.path.exists(S.render.filepath):bpy.ops.render.render(write_still=True)
frame('desk')
S.render.image_settings.quality=73
for i in [1,59,15,30,45]+[j for j in range(2,59) if j not in (15,30,45)]:
 setup(672,28+i*6,10)
 frame(str(i))
