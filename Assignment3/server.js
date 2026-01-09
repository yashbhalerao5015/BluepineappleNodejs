class Calculator {
  constructor(number = 0) {
    this.number = number;
  }
  add(val) {
    this.number += val;
    return this;
  }
  subtract(val) {
    this.number -= val;
    return this;
  }
  multiply(val) {
    this.number *= val;
    return this;
  }
  divide(val) {
    this.number /= val;
    return this;
  }
  getResult() {
    return this.number;
  }
}

const calc = new Calculator();
console.log(calc.add(5).subtract(2).multiply(3).divide(2).getResult());

function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("data fetched succesfully");
    });
  });
}

fetchData()
  .then((msg) => {
    console.log(msg);
  })
  .catch((err) => {
    console.log(err);
  });
