
// NAVBAR THINGSSS
function hideAllSections() {
  $('#rowData').hide();
  $('#recipe').hide();
  $('#form').hide();
}
document.querySelector('.side-links').addEventListener('click',function(e){
document.querySelector('.side-links .active').classList.remove('active')
e.target.classList.add('active')
})
searchByName(" ")

$('aside .closeBtn').on('click',function(e){
    $('nav').animate({width:'toggle',paddingInline:'toggle'},500)
    $(e.target).toggleClass('fa-bars fa-x');
    if ($('nav').is(':visible')) { 
            $('nav .sideLink').each(function(index) {  
                $(this).css({ 'opacity': 0, 'top': '20px' });
                
                $(this).delay(index * 100)
                    .animate({
                        opacity: 1, 
                        top: 0      
                    }, 200); 
            });
        } else { 
            $('nav .sideLink').animate.css({ 'opacity': 0, 'top': '30px' });
        }
})



// divs hover
$(document).on('mouseenter', '.mainImg', function(){
    $(this).find('.overlayCap').stop().animate({bottom:'0'},300);
});

$(document).on('mouseleave', '.mainImg', function(){
    $(this).find('.overlayCap').stop().animate({bottom:'-100%'},200);
});
// searching 
function searchContainer(){
  document.querySelector('#search').innerHTML=`
        <div >
            <input id="searchName" class="bg-transparent  block w-[30rem] fs-[1rem] fw-[400] line-clamp-[1.5] border-[1px] border-solid border-[#ced4da] rounded-[.375rem] py-[7px] px-[6px]  text-white focus:outline-none focus:border-[#ced4da] focus:shadow-blue-400/30 
            focus:shadow-lg transition" type="text" placeholder="Search By Name">
        </div>
        <div >
            <input id="searchLetter" maxlength="1" class="bg-transparent  block w-[30rem] fs-[1rem] fw-[400] line-clamp-[1.5] border-[1px] border-solid border-[#ced4da] rounded-[.375rem] py-[7px] px-[6px]  text-white focus:outline-none focus:border-[#ced4da] focus:shadow-blue-400/30 focus:shadow-lg transition" type="text" placeholder="Search By First Letter">
        </div>
  `
}
$('#searching').on('click', function () {

    hideAllSections();  
    $('#rowData').html("");  
    $('#search').fadeIn(200);

    searchContainer();

    $('#searchName').off('keyup');
    $('#searchLetter').off('keyup');

    $('#searchName').on('keyup', function () {
        searchByName(this.value);
    });

    $('#searchLetter').on('keyup', function () {
        const ch = this.value.charAt(0) || '';
        searchLetter(ch);
    });
});


async function searchByName(meal){
  hideAllSections()
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${meal}`)
  response = await response.json()
  response.meals ? displayMeals(response.meals) : displayMeals([])
        $('#rowData').fadeIn(200);
}
async function searchLetter(meal){
  hideAllSections()
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${meal}`)
  response = await response.json()
  response.meals ? displayMeals(response.meals) : displayMeals([])
        $('#rowData').fadeIn(200);
}




// CATEGORIESS
// showing categories
document.querySelector('#cat').addEventListener('click',function(){
    $('#rowData').fadeIn(200)
    getCategory()
})

// fetching categories API 
async function getCategory(){
    showLoading()
    hideAllSections();
      $('#search').hide()
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    response = await response.json()
    
    displayCategories(response.categories)
        $('#rowData').fadeIn(200);

    hideLoading()
}

// displaying categories
function displayCategories(mealsList){
let categories = ``
for(let i=0 ;i<mealsList.length ; i++){
        categories+=`
        <div id="${mealsList[i].strCategory}" class="mainImg overflow-hidden relative cursor-pointer rounded-md ">
      <img src="${mealsList[i].strCategoryThumb}" alt="">
      <div class="overlayCap text-black text-center p-2 rounded-md ">
        <h3 class="font-semibold text-3xl">${mealsList[i].strCategory}</h3>
        <p class="font-medium pt-3 text-lg">${mealsList[i].strCategoryDescription.split(" ").slice(0, 10).join(" ")}</p>

      </div>
    </div>
        `
    }
    
    document.querySelector('#rowData').innerHTML = categories
}


// dispalying ALL MEALSSS
function displayMeals(mealsList){
  let mealsBox = '';
  for (let i=0; i < mealsList.length; i++){
    mealsBox += `
      <div id="${mealsList[i].idMeal}" class="mainImg meals overflow-hidden relative cursor-pointer rounded-md">
        <img src="${mealsList[i].strMealThumb}" alt="">
        <div class="overlayCap text-black text-center p-2 rounded-md">
          <h3 class="font-semibold text-3xl">${mealsList[i].strMeal}</h3>
        </div>
      </div>`;
  }
  document.querySelector('#rowData').innerHTML = mealsBox;
}


// fetching category meals API
async function getCategoryMeals(category) {
    showLoading()
    hideAllSections();
       $('#search').hide()


    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${(category)}`);
    response = await response.json();

    displayMeals(response.meals);
        $('#rowData').fadeIn(200);
    hideLoading()
}

// showing category meals 

$('#rowData').on('click', '.mainImg', function(e){
    const card = e.target.closest('.mainImg');
    if (!card) return;          
    getCategoryMeals(card.id);
});

// AREASSS
// fetching areas API
async function getArea()
{
    hideAllSections();
  $('#search').hide()

    showLoading()
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
    response = await response.json()
    displayArea(response.meals)
        $('#rowData').fadeIn(200);
    hideLoading()
    
} 
// displaying areas
function displayArea(mealsList){
    
    let Areas = ``
    for(let i=0 ;i<mealsList.length ; i++){
        Areas+=`
        <div data-area="${mealsList[i].strArea}" id="${mealsList[i].strArea}" class="relative .mainImg cursor-pointer text-center">
<i id="${mealsList[i].strArea}" class="fa-solid fa-house-laptop text-7xl"></i>
<h3 class="font-[500] text-[1.5rem]">${mealsList[i].strArea}</h3>
   </div>
        `
    }
document.querySelector('#rowData').innerHTML = Areas
}

// to show areas
document.querySelector('#area').addEventListener('click',function(){
    $('#rowData').fadeIn(200)
    getArea()
})
// fetching area meals API
async function getAreaMeals(area){
    showLoading()
    hideAllSections();
      $('#search').hide()

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
    response = await response.json()
    displayMeals(response.meals)
        $('#rowData').fadeIn(200);

    console.log(response)
    hideLoading()
    
}
$('#rowData').on('click','i',function(){
    getAreaMeals(this.id);
})


// RECIPEEE
// fetching recipes API 
async function getRecipe(mealID) {
    showLoading()
    hideAllSections();
      $('#search').hide()

    let respone = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`)
    respone= await respone.json()
    displayRecipe(respone.meals[0])
        $('#recipe').fadeIn(200);
    hideLoading()
    
}
// to show recipes
$('#rowData').on('click', '.meals', function(e){
  e.stopPropagation();          
  $('#rowData').fadeOut(200);
  getRecipe(this.id);               
  $('#recipe').fadeIn(200);         
});

$('#recipe').on('click', function(e){
  e.stopPropagation();
});
$('.side-links a').on('click', function(){
  $('#recipe').fadeOut(100);
  $('nav').animate({width:'toggle',paddingInline:'toggle'},500)
});

// display recipes
function displayRecipe(meal){
  let mealIng = '';
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`] || '';
    if (ing) {
      mealIng += `<span class="bg-[#cff4fc] text-sm text-[#055160] py-2 px-3 rounded-md text-center border border-[#b6effb]">
                    ${measure} ${ing}
                  </span>`;
    }
  }

  const recipe = `
    <div class="lg:w-1/3 md:w-1/3 sm:w-[100%] ">
      <img class="w-100 rounded-md" src="${meal.strMealThumb}" alt="">
      <h2 class="text-lg mt-3">${meal.strMeal}</h2>
    </div>
    <div class="lg:w-2/3 md:w-2/3 sm:w-[100%] mt-4 lg:mt-0">
      <h2 class="text-3xl">Instructions</h2>
      <p>${meal.strInstructions || 'No instructions available.'}</p>
      <br>
      <h3 class="text-xl"><span class="font-bold">Area : </span>${meal.strArea || '-'}</h3>
      <h3 class="text-xl"><span class="font-bold">Category : </span>${meal.strCategory || '-'}</h3>
      <h3 class="font-bold text-xl">Recipes :</h3>
      <div class="grid grid-cols-2 md:grid-cols-3 pt-2 gap-3">${mealIng}</div>
      <h3 class="mb-3 text-xl">Tags :</h3>
      <div class="flex gap-2 mt-2">
        ${ meal.strSource ? `<a target="_blank" href="${meal.strSource}" class="bg-green-700 text-md text-white py-2 px-3 rounded-md hover:bg-green-800">Source</a>` : '' }
        ${ meal.strYoutube ? `<a target="_blank" href="${meal.strYoutube}" class="bg-red-600 text-md text-white py-2 px-3 rounded-md hover:bg-red-800">Youtube</a>` : '' }
      </div>
    </div>
  `;

  document.querySelector('#recipe').innerHTML = recipe;
}


// INGREDIENTSSSS

// fetching ingredients API

async function getIngredients(){
    showLoading();
    hideAllSections();
    $('#search').hide()

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    response = await response.json();

    displayIngredients(response.meals);

    // عرض الحاوية بعد تعبئتها
    $('#rowData').fadeIn(200);

    hideLoading();
}



// displaying ingredients 
function displayIngredients(mealsList){
let Ingredients = ``
    for(let i=0 ;i<mealsList.length ; i++){
        Ingredients+=`
        <div id="${mealsList[i].strIngredient}" class="relative mainIngredient cursor-pointer text-center">
<i class="fa-solid fa-drumstick-bite text-7xl fa-8xl"></i>
<h3 class="font-[500] text-[1.5rem]">${mealsList[i].strIngredient}</h3>
<p>${ (mealsList[i].strDescription || '').split(/\s+/).slice(0,20).join(' ') || 'No description available.' }</p>

   </div>
        `
}
document.querySelector('#rowData').innerHTML = Ingredients

}

// showing ingredients
document.querySelector('#Ingredients').addEventListener('click',function(){
    getIngredients()
})

// fetching ingredient meals
async function getIngredientsMeals(Ingredients){
    showLoading()
    hideAllSections()
    $('#search').hide()
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${Ingredients}`)
    response = await response.json()
    displayMeals(response.meals)
    $('#rowData').fadeIn(200); 

    hideLoading()
}

// SHOWING INGREDIENTS MEALSSSSSSS
$('#rowData').on('click','.mainIngredient',function(){
    getIngredientsMeals(this.id);
})

// CONTACTS SECTION
// DISPLAYING CONTACTS
let submitBtn;
let nameInputTouched = false;
let emailInputTouched = false;
let phoneInputTouched = false;
let ageInputTouched = false;
let passwordInputTouched = false;
let repasswordInputTouched = false;

function displayContact(){
    document.querySelector('#form').innerHTML = `
    <header class="mb-6 text-center ">
        <h1 class="text-3xl text-gray-300 md:text-4xl font-extrabold tracking-tight">Contact Information Form</h1>
        <p class="mt-2 text-gray-300">Create an account to save your favorite recipes.</p>
    </header>

    <form id="signupForm" class="grid grid-cols-1 md:grid-cols-2 gap-6 px-6">
      <div>
        <label class="block text-sm font-medium text-gray-300 mb-2">Full name</label>
        <input id="name" type="text" placeholder="Enter your name"
               class="w-full rounded-xl p-3 bg-transparent border border-white/6 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-400 transition" />
        <div id="nameAlert" class="alert hidden" role="alert">
          <span class="font-medium">Special characters and numbers not allowed</span> 
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
        <input id="email" type="email" placeholder="you@domain.com" value=""
               class="w-full rounded-xl p-3 bg-transparent border border-white/6 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-400 transition" />
        <div id="emailAlert" class="alert hidden" role="alert">
          <span class="font-medium">Email not valid *example@yyy.zzz*</span>
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-300 mb-2">Phone</label>
        <input id="tel" type="tel" placeholder="Enter your phone"
               class="w-full rounded-xl p-3 bg-white/5 border border-white/6 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-400 transition" />
        <div id="telAlert" class="alert hidden" role="alert">
          <span class="font-medium">Enter valid Phone Number</span> 
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-300 mb-2">Age</label>
        <input id="age" type="number" placeholder="Enter your age"
               class="w-full rounded-xl p-3 bg-white/5 border border-white/6 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-400 transition" />
        <div id="ageAlert" class="alert hidden" role="alert">
          <span class="font-medium">Please Enter your age</span> 
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-300 mb-2">Password</label>
        <input id="pass" type="password" placeholder="Choose a password"
               class="w-full rounded-xl p-3 bg-white/5 border border-white/6 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-400 transition" />
        <div id="passAlert" class="alert hidden" role="alert">
          <span class="font-medium">Enter valid password *Minimum eight characters, at least one letter and one number*</span> 
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-300 mb-2">Confirm password</label>
        <input id="rePass" type="password" placeholder="Repeat password"
               class="w-full rounded-xl p-3 bg-white/5 border border-white/6 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-400 transition" />
        <div id="repassAlert" class="alert hidden" role="alert">
          <span class="font-medium">Repassword does not match</span> 
        </div>
      </div>

      <!-- Submit -->
      <div class="md:col-span-2 flex justify-center mt-2">
        <button id="submitBtn" disabled type="submit"
                class="inline-flex items-center gap-2 px-8 py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-yellow-200 to-orange-500 text-white font-semibold shadow-xl hover:scale-[.995] active:scale-[.985] transition">
          Submit
        </button>
      </div>
    </form>

    <footer class="mt-6 text-center text-gray-400 text-sm">
      By joining you agree to our <a href="#" class="text-yellow-300 underline">Terms & Privacy</a>
    </footer>
    `;

    submitBtn = document.getElementById("submitBtn");

    const ids = ['name','email','tel','age','pass','rePass'];
    ids.forEach(id => {
      if (!document.getElementById(id)) return;
      document.getElementById(id).addEventListener('focus', () => {
        if (id === 'name') nameInputTouched = true;
        if (id === 'email') emailInputTouched = true;
        if (id === 'tel') phoneInputTouched = true;
        if (id === 'age') ageInputTouched = true;
        if (id === 'pass') passwordInputTouched = true;
        if (id === 'rePass') repasswordInputTouched = true;
        // كل مرة المستخدم يكتب نتأكد
        inputsValidation();
      });
      // تحقق أثناء الكتابة
      document.getElementById(id).addEventListener('input', inputsValidation);
    });

    // منع submit الحقيقي (تقدر تغيري حسب الحاجة)
    document.getElementById('signupForm').addEventListener('submit', function(e){
      // هنا تقدر ترسل البيانات عبر fetch أو تعرض رسالة نجاح
      if (!submitBtn.disabled) alert('Form ready to submit!');
    });

    inputsValidation();
}


function inputsValidation() {
    // name
    if (nameInputTouched) {
        if (nameValidation()) 
            $('#nameAlert').addClass('hidden');
         else $('#nameAlert').removeClass('hidden');
    } else {
        $('#nameAlert').addClass('hidden');
    }

    // email
    if (emailInputTouched) {
        if (emailValidation()) 
            $('#emailAlert').addClass('hidden');
         else $('#emailAlert').removeClass('hidden');
    } else {
        $('#emailAlert').addClass('hidden');
    }

    // phone
    if (phoneInputTouched) {
        if (phoneValidation()) 
            $('#telAlert').addClass('hidden'); 
        else $('#telAlert').removeClass('hidden');
    } else {
        $('#telAlert').addClass('hidden');
    }

    // age
    if (ageInputTouched) {
        if (ageValidation()) $('#ageAlert').addClass('hidden'); 
        else $('#ageAlert').removeClass('hidden');
    } else {
        $('#ageAlert').addClass('hidden');
    }

    // password
    if (passwordInputTouched) {
        if (passwordValidation()) $('#passAlert').addClass('hidden');
         else $('#passAlert').removeClass('hidden');
    } else {
        $('#passAlert').addClass('hidden');
    }

    // repassword
    if (repasswordInputTouched) {
        if (repasswordValidation()) $('#repassAlert').addClass('hidden');
         else $('#repassAlert').removeClass('hidden');
    } else {
        $('#repassAlert').addClass('hidden');
    }

    // enable/disable submit
    const allValid = nameValidation() &&
                     emailValidation() &&
                     phoneValidation() &&
                     ageValidation() &&
                     passwordValidation() &&
                     repasswordValidation();

    if (submitBtn) submitBtn.disabled = !allValid;
}


// REGEX
function nameValidation() {
    return (/^[a-zA-Z ]+$/.test(document.querySelector('#name').value.trim()));
}

function emailValidation() {
    return (/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(document.querySelector('#email').value.trim()));
}

function phoneValidation() {
    return (/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(document.querySelector('#tel').value.trim()));
}

function ageValidation() {
    const v = document.querySelector('#age').value.trim();
    if (!v) return false;
    const n = Number(v);
    return Number.isInteger(n) && n >= 1 && n <= 200;
}

function passwordValidation() {
    return (/^(?=.*\d)(?=.*[a-z])[0-9a-zA-Z]{8,}$/.test(document.querySelector('#pass').value));
}

function repasswordValidation() {
    return document.querySelector('#rePass').value === document.querySelector('#pass').value && document.querySelector('#rePass').value.length > 0;
}

// show contacts
// عايزة اظبط الحتة دي 
// لما تدوسي على Contact
$('nav').on('click', '#contact', function(){
hideAllSections();
  $('#search').hide()

displayContact()
    $('#form').fadeIn(200);



});

function showLoading() {
    $('.loading-page').fadeIn(200);
    $('.load').removeClass('hidden')
    $('.load').addClass('grid')
    $('body').css('overflow', 'hidden');
}
 
function hideLoading() {
    $('.loading-page').fadeOut(300, function () {
        $('body').css('overflow', 'auto');
        $('.load').removeClass('grid')
    $('.load').addClass('hidden')
    });
}
