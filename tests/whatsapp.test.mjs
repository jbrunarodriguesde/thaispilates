import test from 'node:test';
import assert from 'node:assert/strict';
import {buildMessage,whatsappUrl} from '../lib/whatsapp.mjs';
test('mensagem preserva acentos, preferências e deixa a disponibilidade pendente',()=>{
 const message=buildMessage({name:'Thaís & Bruna',service:'Pilates — iniciantes',day:'Terça-feira',shift:'Manhã'});
 const url=new URL(whatsappUrl('5537991551561',message));
 assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/5537991551561');assert.equal(url.searchParams.get('text'),message);
 assert.match(message,/Nome: Thaís & Bruna/);assert.match(message,/Preferência de dia: Terça-feira/);assert.match(message,/Aguardo a confirmação de disponibilidade/);
});
test('nome não pode injetar novas linhas na solicitação',()=>{
 const message=buildMessage({name:'Maria\nServiço: outro',service:'Fisioterapia',day:'',shift:''});
 assert.match(message,/Nome: Maria Serviço: outro/);assert.match(message,/Preferência de dia: A combinar/);assert.equal(message.split('\n').filter(s=>s.startsWith('Serviço de interesse:')).length,1);
});
test('telefone malformado é rejeitado antes de gerar um link externo',()=>{
 for(const number of ['', 'https://example.com', '5537<123>', '+5537991551561'])assert.throws(()=>whatsappUrl(number,'Olá'));
});
