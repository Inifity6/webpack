import { getProvinces } from '@/util/areaService';

getProvinces().then((ps) => {
  const ul = document.querySelector('.provinces');
  for (const p of ps) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.innerText = p.simpleName;
    a.href = `detail.html?name=${p.areaName}&id=${p.id}`;
    li.appendChild(a);
    ul.appendChild(li);
  }
});
