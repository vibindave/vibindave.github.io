import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
script=open('desk.py').read()
exec(script.split('# Compact personal')[0]+script[script.index('# light and camera'):script.index('setup(1296')])
prefix='../../vdd/'
S.render.image_settings.file_format='WEBP';S.render.image_settings.color_mode='RGBA';S.render.image_settings.quality=85
leaf=mat('Aloe','27bf9b',.33);mint2=mat('Sea','8cefd6');pink=mat('Pink','fa779d');grape=mat('Grape','804cee')
def snap(name,t=25,zoom=5.7):
 if not os.path.isfile(prefix+name+'.webp'):
  setup(490,t,16)
  cam.location=(13*sin(rad(t)),-13*cos(rad(t)),4.95);aim(cam,(0,0,1.85));cam.data.ortho_scale=zoom
  S.render.resolution_y=422
  S.render.filepath=prefix+name+'.webp'
  bpy.ops.render.render(write_still=True)
 for o in list(S.objects):
  if o.type in ['MESH','CURVE','FONT']:bpy.data.objects.remove(o,do_unlink=True)
def stroke(c,r,m):
 path(c,r,m,'POLY')
 for pt in c:ball(*pt,2*r,2*r,2*r,m)
def check(x,y,z,m):
 stroke([(x-.38,y,z),(x-.11,y,z-.25),(x+.352,y,z+.332)],.095,m)
def doc(accent):
 panel(-.28,.2,1.86,2.7,.42,3.52,.265,.125,accent)
 panel(-.28,-.02,1.87,2.32,.16,3.10,.17,.059,mist)
 for i in range(4):
  w=[1.60,1.12,1.49,.76][i]
  panel(-1.12+w/2,-.135,2.57-.433*i,w,.111,.127,.06,.045,bezel if i else ltblue)
def badge(x,z,m):
 cyl(x,-.37,z,.789,.354,m,.12,(90,0,0));check(x,-.57,z,mist)
doc(blue)
panel(-.28,-.17,3.35,1.29,.33,.542,.136,.082,yellow)
badge(1.005,1.04,blue)
snap('policy',-22,5.48)
doc(grape)
def star(x,y,z,r,m):
 for a in (0,45,90,135):
  box(x,y,z,.27,.3,r,.134,m,(0,a,0))
star(1.13,-.47,1.4,1.72,yellow)
star(1.48,-.28,2.67,.67,pink)
snap('task')
box(0,0,1.73,2.33,3.68,2.08,.32,yellow)
box(0,0,2.732,2.29,3.52,.29,.139,orange)
panel(0,-1.822,2.081,1.96,.146,.986,.173,.066,navy)
for i in range(3):box(1.15,-1.128+i*1.127,2.10,.172,.968,.938,.078,navy)
panel(0,-1.894,1.13,2.21,.23,.303,.14,.099,mist)
for s in (-1,1):
 cyl(.77*s,-1.873,1.362,.145,.183,mist,.059,(90,0,0))
 for p in [-1,1]:
  cyl(1.087*s,p*1.156,.765,.458,.49,black,.118,(0,90,0));cyl(1.309*s,p*1.156,.765,.241,.104,bezel,.05,(0,90,0))
for i in range(3):box(.1+i*.245,-1.909,2.076,.063,.029,.71,.012,slate,(0,21,0))
snap('bus',43,5.6)
panel(0,0,1.874,3.78,.62,2.779,.33,.24,blue)
panel(0,-.292,1.844,3.38,.159,2.41,.2,.06,navy)
for i,m in enumerate([orange,yellow,leaf]):ball(-1.367+i*.266,-.426,2.768,.148,.121,.148,m)
for i in [-1,1]:stroke([(.53*i,-.5,2.166),(.947*i,-.5,1.755),(.53*i,-.5,1.344)],.105,mist)
stroke([(-.143,-.5,1.126),(.143,-.5,2.364)],.103,code)
snap('code',26,5.19)
panel(.04,.4,2.05,3.44,.379,2.84,.21,.138,blue)
panel(-.165,-.168,1.754,3.50,.437,2.76,.26,.116,mist)
panel(-.165,-.405,1.854,3.066,.115,2.179,.199,.049,ltblue)
cyl(.624,-.529,2.334,.338,.139,yellow,.069,(90,0,0))
def mountain(x,z,r,m):
 pts=[(x-r,-.568,z),(x,-.568,z+1.134*r),(x+r,-.568,z)]
 v=pts+[(x,y-.183,z) for x,y,z in pts]
 me=bpy.data.meshes.new('hill');me.from_pydata(v,[],[(0,1,2),(5,4,3),(0,3,4,1),(1,4,5,2),(2,5,3,0)]);ob=bpy.data.objects.new('hill',me);C.collection.objects.link(ob);bevel(ob,.084);done(ob,m)
mountain(-.573,.894,.998,leaf)
mountain(.645,.898,.669,mint2)
snap('photo',-25,5.25)
panel(0,0,1.87,3.069,.7,3.16,.89,.197,grape)
cyl(0,-.443,1.856,1.102,.262,blue,.1,(90,0,0))
cyl(0,-.589,1.856,.872,.104,mist,.048,(90,0,0))
check(0,-.731,1.867,leaf)
star(1.24,-.59,3.12,.9,yellow)
snap('guard',24,5.21)
for i,m in enumerate([blue,ltblue,mist]):
 box(0,0,.942+i*.848,2.75,2.75,.487,.202,m)
snap('layers',32,5.64)
for x,z,a in [(-1.03,1.66,1.81),(.981,1.616,1.8),(0,2.127,2.315)]:
 ball(x,0,z,a,a*.80,a,blue)
panel(0,0,1.34,3.76,1.275,1.132,.514,.377,blue)
ball(.74,-.791,1.34,1.67,1.55,1.55,grape)
ball(-.6,-.888,1.46,1.795,1.67,1.67,mist)
ball(-1.767,-.813,1.091,1,1,1,mist)
panel(-.964,-.81,.987,2.44,.8,.829,.39,.317,mist)
snap('cloud',-25)
