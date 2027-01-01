export const MENU={
  'Kulhad chai':{'Kulhad masala chai':30,'Adrak chai':25,'Elaichi chai':25,'Kesar chai':45,'Tandoori chai':50,'Gud wali chai':30},
  'Desi classic':{'Cutting chai':12,'Special doodh chai':20,'Irani chai':30,'Sulaimani chai':25,'Kashmiri kahwa':60,'Noon chai':50},
  'Herbal':{'Tulsi chai':25,'Lemongrass chai':25,'Pudina chai':25,'Green tea':30,'Black tea':15,'Lemon tea':20},
  'Flavoured':{'Chocolate chai':40,'Rose chai':35,'Paan chai':40,'Butterscotch chai':40},
  'Thandi':{'Lemon iced tea':60,'Peach iced tea':70,'Thandi masala chai':60}
};
export const PRICE=Object.assign({},...Object.values(MENU));
// ingredient: naam, rang, shape
export const ING={p:['Chai patti','#3a2210','leaf'],d:['Doodh','#fff3dc','milk'],a:['Adrak','#cfa468','ball'],e:['Elaichi','#8fa84e','pod'],c:['Dalchini','#8b4a22','stick'],l:['Laung','#5a2a18','cone'],m:['Kali mirch','#2b211c','ball'],s:['Cheeni','#ffffff','cube'],k:['Kesar','#e0521b','thread'],g:['Gud','#a8641c','cube'],n:['Nimbu','#f2d530','slice'],b:['Badam','#d9b48a','pod'],h:['Green tea patti','#5f7a36','leaf'],x:['Namak','#eeeeee','cube'],y:['Baking soda','#dddddd','ball'],t:['Tulsi','#3f8a3a','leaf'],w:['Shahad','#e8a21c','ball'],r:['Lemongrass','#a9c46c','stick'],u:['Pudina','#4fa35a','leaf'],o:['Chocolate','#4a2615','cube'],q:['Gulab ki pankhudi','#d9486b','slice'],z:['Paan patta','#2f7d46','slice'],f:['Saunf','#b7c27a','thread'],j:['Butterscotch','#d99a2b','cube'],i:['Baraf','#cfefff','cube'],v:['Aadu','#f29a5c','slice']};
export const RECIPE={'Kulhad masala chai':'paeclmsd','Adrak chai':'pasd','Elaichi chai':'pesd','Kesar chai':'pkesd','Tandoori chai':'paesd','Gud wali chai':'pagd','Cutting chai':'pasd','Special doodh chai':'pesd','Irani chai':'pesd','Sulaimani chai':'plens','Kashmiri kahwa':'hkecb','Noon chai':'hxybd','Tulsi chai':'ptaw','Lemongrass chai':'pras','Pudina chai':'pus','Green tea':'h','Black tea':'p','Lemon tea':'pnw','Chocolate chai':'posd','Rose chai':'pqsd','Paan chai':'pzfsd','Butterscotch chai':'pjsd','Lemon iced tea':'pnsi','Peach iced tea':'pvsi','Thandi masala chai':'pecsid'};
