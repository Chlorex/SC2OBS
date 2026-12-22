import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { catalog,formatValue } from '../catalog.mjs';
import { installLocales,setLanguage,t,fieldLabel,readingText } from '../public/i18n.js';
const dictionaries=JSON.parse(fs.readFileSync(new URL('../public/locales.json',import.meta.url),'utf8'));installLocales(dictionaries);
test('DE EN FR cover every catalogue label, category and enum with identical translation keys',()=>{
 for(const lang of ['en','fr'])assert.deepEqual(Object.keys(dictionaries[lang]).sort(),Object.keys(dictionaries.de).sort());
 for(const key of [...new Set(catalog.fields.flatMap(f=>f.label.split(' · '))),...catalog.categories.map(c=>c.label)])for(const lang of ['de','en','fr'])assert.ok(dictionaries[lang][key],lang+': '+key);
 for(const f of catalog.fields.filter(f=>f.enumValues))for(const value of Object.values(f.enumValues)){const reading=formatValue(f,value);if(reading)for(const lang of ['de','en','fr'])assert.ok(dictionaries[lang][reading.text],lang+': '+reading.text);}
 for(const [key,value]of Object.entries(dictionaries.de)){const placeholders=key.match(/\{\w+\}/g)||[];for(const lang of ['en','fr'])assert.deepEqual(dictionaries[lang][key].match(/\{\w+\}/g)||[],placeholders,key);assert.ok(value);}
});
test('measurement labels, number formatting and state text follow the selected language',()=>{
 const field=catalog.fields.find(f=>f.id==='actor.vitals.heartRate'),fractional={...field,precision:1};setLanguage('fr');assert.equal(fieldLabel(field),'Fréquence cardiaque');assert.equal(readingText(fractional,{number:72.5,text:'72,5'}),'72,5');assert.equal(readingText(field,{number:72.5,text:'72,5'}),'73');assert.equal(t('Schließen'),'Fermer');setLanguage('en');assert.equal(fieldLabel(field),'Heart rate');assert.equal(readingText(fractional,{number:72.5,text:'72,5'}),'72.5');assert.equal(readingText({kind:'bool'},{text:'Ja'}),'Yes');setLanguage('de');
});
