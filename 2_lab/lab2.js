const obj1 = {
    className: 'open menu'
};

removeClass(obj1, 'open');
console.log(obj1.className);

removeClass(obj1, 'blabla');
console.log(obj1.className);

const obj2 = {
    className: 'my menu menu'
};

removeClass(obj2, 'menu');
console.log(obj2.className);