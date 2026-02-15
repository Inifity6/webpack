/**
 * 得到所有省份
 */
export async function getProvinces() {
  return await fetch('/api/local').then((resp) => resp.json());
}

/**
 * 得到省份对应的所有城市
 * @param {*} parentId 省份id
 * @returns
 */
export async function getCities(parentId) {
  const url = `/api/local?parentId=${parentId}`;
  return await fetch(url).then((resp) => resp.json());
}
