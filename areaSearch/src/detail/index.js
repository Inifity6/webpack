import { getCities } from '@/util/areaService';
import qs from 'query-string';

const parsed = qs.parse(location.search);

const h1 = document.querySelector('.title');
h1.innerText = parsed.name;

getCities(parsed.id).then((cs) => {
  const container = document.querySelector('.container');
  const dl = document.createElement('dl');
  for (const c of cs) {
    const dd = document.createElement('dd');
    dd.innerText = c.simpleName;
    dl.appendChild(dd);
  }
  container.appendChild(dl);
});
