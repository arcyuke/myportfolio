'use strict';
const el = (tag, text, cls) => {
  const node=document.createElement(tag);
  if(text) node.textContent=Array.isArray(text)?text.join(' · '):text;
  if(cls) node.className=cls;
  return node;
};
const counter = i=>String(i+1).padStart(2,'0');
const renderCases=(items,target,isDemo=false)=>items.forEach((item,i)=>{
  const article=el('article');
  const content=el('div',null,'case-text');
  content.append(el('div', isDemo?item.status:counter(i)+' / '+item.status,'meta'),el(isDemo?'h4':'h3',item.title),el('p',item.problem));
  if(Array.isArray(item.features) && item.features.length){
    const list=el('ul');
    item.features.forEach(feature=>list.append(el('li',feature)));
    content.append(list);
  }else if(typeof item.features==='string' && item.features) content.append(el('p',item.features));
  content.append(el('p',item.stack,'stack'));
  const links=el('div',null,'case-links');
  (item.links||[]).forEach(({label,url})=>{
    if(!/^https:\/\//.test(url))return;
    const link=el('a',label+' →');link.href=url; links.append(link);
  });
  content.append(links);article.append(content);
  if(item.image){
    const img=el('img');img.alt=item.imageAlt||item.title;img.loading='lazy';img.decoding='async';img.src=item.image;
    const media=el('figure');media.append(img);
    if(item.secondImage) {
      media.classList.add('case-pair');
      const detail=el('img');
      detail.loading='lazy';detail.decoding='async';detail.alt=item.secondImageAlt||item.title;
      detail.src=item.secondImage;media.append(detail);
    }
    article.append(media);
  }else article.classList.add('text-only');
  target.append(article);
});
renderCases(window.PORTFOLIO_CASES||[],document.querySelector('#cases'));
renderCases(window.PORTFOLIO_DEMOS||[],document.querySelector('#demos'),true);
(window.PORTFOLIO_PRICE_GROUPS||[]).forEach(({title,items},i)=>{
  const group=el('details');group.open=i===0;
  group.append(el('summary',title));
  for (const {name,price,description,unit} of items){
    const row=el(description?'details':'div',null,'row');
    const line=el(description?'summary':'div',null,'line');
    line.append(el('span',name),el('span','от '+Number(price).toLocaleString('ru-RU')+' ₽'+(unit==='услуга'?'':'/'+unit),'price'));
    row.append(line);if(description) row.append(el('p',description));
    group.append(row);
  }
  document.querySelector('#tariffs').append(group);
});
(window.PORTFOLIO_TERMS||[]).forEach(({name,value})=>{
  document.querySelector('#terms').append(el('dt',name),el('dd',value));
});
