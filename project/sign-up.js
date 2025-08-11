const myForm = document.getElementById('myForm');
const inputName = document.getElementById('name');
const inputEmail = document.getElementById('email');
const inputphonenumber=document.getElementById('phonenumber');
const inputpassword = document.getElementById('password');
const inputretypepassword = document.getElementById('retypepassword');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phonenumberError = document.getElementById('phoneError');
const passwordError = document.getElementById('passwordError');
const retypepasswordError = document.getElementById('retypepasswordError');

const validateName = (name) => {
    if(name.length<2 || name.length>20) 
    {
        nameError.textContent = '* The name is not valid';
        return false;
    }
    else
    {
        return true;
    }
}
const validateEmail = (email) => {
    if(email.indexOf('@') === -1)
    {
        emailError.textContent = '* The email is not valid';
        return false;     
    }
    if(email.indexOf('.') === -1)
    { 
        emailError.textContent = '* The email is not valid';
        return false;
    }
    if(email.indexOf('.') < email.indexOf('@'))
    {
        emailError.textContent = '* The email is not valid';
       return false;
    }  
    else
    {
        return true;
    }
}
const validatephonenumber = (phonenumber) => {
    if(phonenumber.length!=10 && phonenumber.length!=9)
    {
        phoneError.textContent = '* The phonenumber is not valid';
        return false;

    }
    if(phonenumber[0]!=0)
    {
        phoneError.textContent = '* The phonenumber is not valid';
        return false;
    }
    else
    {
        return true;
    }
}
const validatepassword = (password) => {
    let tmpN=0;
    let tmpC=0;
    for(let i=0; i<password.length; i++)
    {
        if(password[i]>'0' && password[i]<'10')
        tmpN++;
    }
    for(let i=0; i<password.length; i++)
    {
        if(password[i]>'a' && password[i]<'z')
        tmpC++;
    }
    if(tmpN===0 && tmpC===0)
    {
        passwordError.textContent = '* The password is not valid';
        return false;
    }
    if(password.length<7)
    {
        passwordError.textContent = '* The password is not valid';
        return false;
    }
    else
    {
        return true;        
    }
}
const validateretypepassword = (retypepassword) => {
    if(retypepassword!=password.value)
    {
        retypepasswordError.textContent = '* The retypepassword is not valid';
        return false;
    }
    else
    {
        return true;
    }
}

const validateForm = (e) => {
    e.preventDefault();
    const isvalidateName = validateName(inputName.value);
    const isvalidateEmail = validateEmail(inputEmail.value);
    const isvalidatephonenumber = validatephonenumber(inputphonenumber.value);
    const isvalidatepassword = validatepassword(inputpassword.value);
    const isvalidateretypepassword = validateretypepassword(inputretypepassword.value);
    
    if(isvalidateName && isvalidateEmail && isvalidatephonenumber && isvalidatepassword && isvalidateretypepassword)
    {
        const user = {
            name: inputName.value,
            email: inputEmail.value,
            phonenumber: inputphonenumber.value,
            password: inputpassword.value,
            points: null
        }
        let  userDataArray;
        userDataArray = JSON.parse(localStorage.getItem('userDataArray'))
        if(!userDataArray)
        {
            userDataArray = []; 
        } 
        const existingUser = userDataArray.find((u) => u.email === user.email);    
        if (existingUser)
        {
            alert("An account with this email already exists");
            window.location.href='./log-in.html';
        }   
        else
        {
            userDataArray.push(user);
            userDataArray = JSON.stringify(userDataArray);
            localStorage.setItem('userDataArray', userDataArray); //מחזיר את המערך המעודכן
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = './choose-level.html';
        }
    }
};

myForm.addEventListener('submit', validateForm);
