const grayHeart=document.querySelector('.gray-heart');
const redHeart=document.querySelector('.red-heart');
// console.log(grayHeart);
// console.log(redHeart);
//  upper 2 lines are use to check if js is working or not

// the addEventListerner is used when we click
grayHeart.addEventListener('click',()=>
{
    // after clicking it adds the animation and fills the color to heart from css
    redHeart.classList.add('animation');
    grayHeart.classList.add('fill-color');
});
// if we remove the below code then it will only works one time
redHeart.addEventListener('click',()=>
{
        // after clicking and once it displayed red then if we click again it removes the animation and fills the color to heart from css
    redHeart.classList.remove('animation');
    grayHeart.classList.remove('fill-color');
});
