function removeClass(obj, cls) {
    let classes = obj.className.split(' ');
    classes = classes.filter(function(item) {
        return item !== cls;
    });
    obj.className = classes.join(' ');
}
