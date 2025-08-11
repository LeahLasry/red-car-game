const myForm2 = document.getElementById('myForm2');
const inputEmail = document.getElementById('email');
const inputpassword = document.getElementById('password');
const nameError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

const validateFormlogin = (e)=>{
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem('userDataArray'));
    if(!users)
    {
      users = [];
    }

    const existingUserEmail = users.find((u) => u.email === inputEmail.value);  
    const existingUser = users.find((u) => u.password === inputpassword.value);  
    if(existingUserEmail)
    {
      if (existingUser) 
      {
        localStorage.setItem('currentUser', JSON.stringify(existingUser));
        window.location.href = './choose-level.html';
      } 
      else
      {
        alert("סיסמה שגויה. יש לנסות שוב");
      }
    }
    else
    {
      window.location.href='./sign-up.html';
    }
};

myForm2.addEventListener('submit',validateFormlogin );

const user = {
  email: inputEmail.value,
  password: inputpassword.value
}






















// const myForm = document.getElementById('myForm');
// const inputName = document.getElementById('name');
// const inputEmail = document.getElementById('email');
// const inputNumber = document.getElementById('number');
// const inputPassword = document.getElementById('password');
// const inputgood = document.getElementById('passwordGood');
// const nameError = document.getElementById('nameError');
// const emailError = document.getElementById('emailError');
// const numberError = document.getElementById('numberError');
// const passwordError = document.getElementById('passwordError');
// const passwordErrorg = document.getElementById('passwordErrorg');
// let  counter=0;
// const validateName = (name)=>{
//     if(name.length<4 || name.length>20 ){
//         nameError.textContent = '* The name is not valid';
//         counter++;
//         return false;
//     }
//     else{
//         return true;
//     }
// }
// const validateEmail = (email)=>{
//     if(email.indexOf('@')===-1 || email.indexOf('.')===-1){
//         emailError.textContent = '* The email is not valid';
//         counter++;
//         return false;
//     }
//     else{
        
//         return true;
//     }
// }
// const validateNumber = (number)=>{
//     if(!(number.indexOf('0')===0 && (number.length===9 || number.length===10))){
//        numberError.textContent = '* The number is not valid';
//         counter++;
//         return false;
//     }
//     else{
        
//         return true;
//     }
// }
// const validatePassword= (password)=>{ 
//     if( password.length<10){ 
//         let flagchar=false;
//         let flagletter=false;
//         let flagnum=true;
//         for(let i=0;i<password.length;i++){
//             if(password[i]>'0' && password[i]<'9')
//             {
//                 flagnum=true;
//             } 
//             else{ 
//             if(password[i]>'A' && password[i]<'z')
//             {
//                 flagletter=true;
//             }
//             else{
//                 flagchar=false;
//             }
//             } 

//         }
//         if(flagnum &&  flagletter && flagchar){
//              return true;
//         }   
//     }
//     else{  
//       passwordError.textContent = '* The number is not valid';
//         counter++;
//         return false;
//     }
// }
// const validatePasswordg= (password, passwordg)=>{
// if(password!==passwordg){
//       passwordErrorg.textContent = '* The password  is not conect';
//         counter++;
//         return false;
//     }
//     else{
        
//         return true;
//     }
// }
// const validateForm = (e)=>{
//     e.preventDefault();
//     validateName (inputName.value);
//     validateEmail (inputEmail.value);
//     validateNumber(inputNumber.value);
//     validatePassword(inputPassword.value);
//     validatePasswordg(inputPassword.value , inputgood.value);
//     if(counter===0){
//         window.location.href='./Instructions.html';
//     }    
// }
// myForm.addEventListener('submit', validateForm);
// window.location.href = './game.html';
