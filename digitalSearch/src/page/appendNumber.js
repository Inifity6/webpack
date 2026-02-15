import radColor from '../utils/radColor';
import { getRandom } from '../utils/radColor';

const divContainer = document.querySelector('#divContainer');
const divCenter = document.querySelector('#divCenter');

export default function (n, isPrime) {
  const span = document.createElement('span');
  if (isPrime) {
    const color = radColor();
    span.style.color = color;
    createCenterPrimeNumber(n, color);
  }
  span.innerText = n;
  divContainer.appendChild(span);
  // 产生中间的数字
  createCenterNumber(n);
}

function createCenterNumber(n) {
  divCenter.innerText = n;
}

/**
 * 在中间产生一个素数
 * @param {number} n
 * @param {string} color
 */
function createCenterPrimeNumber(n, color) {
  const div = document.createElement('div');
  div.className = 'center';
  div.style.color = color;
  div.innerText = n;
  document.body.appendChild(div);
  // div.clientHeight;
  getComputedStyle(div).left;
  div.style.transform = `translate(${getRandom(-200, 200)}px,${(-300, 300)}px)`;
  div.style.opacity = 0;
}
