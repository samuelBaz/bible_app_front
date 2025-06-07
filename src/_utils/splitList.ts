
const splitList = (list: Array<any>, size: number) => {
  const result = [];
  for (let i = 0; i < list.length; i += size) {
    result.push(list.slice(i, i + size));
  }
  return result;
};

const countWords = (list: Array<any>, size: number) => {
  let result = 0;
  for (let i = 0; i < list.length; i += size) {
    const verse = list[i];
    result += verse.text.split(" ").length;
  }
  return result;
};

export { splitList, countWords };
