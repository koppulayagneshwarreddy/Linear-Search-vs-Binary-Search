const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

app.post('/search', (req, res) => {
  const { array, target, algorithm } = req.body;
  if (!Array.isArray(array) || typeof target === 'undefined') {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const parsedArray = array.map(x => Number(x));
  const parsedTarget = Number(target);

  const start = process.hrtime.bigint();
  let index;
  if (algorithm === 'binary') {
    parsedArray.sort((a, b) => a - b);
    index = binarySearch(parsedArray, parsedTarget);
  } else {
    index = linearSearch(parsedArray, parsedTarget);
  }
  const end = process.hrtime.bigint();
  const durationNs = Number(end - start);

  res.json({ index, durationNs, array: parsedArray });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
