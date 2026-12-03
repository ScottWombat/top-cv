import { capitalize } from "~/utils/app-utils";
export const validateForm = (name, value) => {
    let nameLbl = capitalize(name) 
    let error = '';
    if(value === ''){
        error = `${nameLbl} is required`;
        return error;
    }
    if (name === "name") {
        if (value.length < 5) {
                error = "Name must be at least 5 characters"
        }else{
            let v = /^[a-zA-Z0-9\s]*$/.test(value)
            if(!v){
                    error='Special characters are not allowed';
                    return error;
            }
        }
    }else if (name === "email"){
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(value)) {
                error = "Email is invalid"
                return error;
        }
        
    }else{
          // Regex matches: 1234567890 OR 123-456-7890 OR 123 456 7890
        if(value.length !== 10){
            error = "10 ligit numbers are required";
            return error;
        }
        
        let phone = value.replace(/[\s-]/g, '');  
        const regex = /^\d{10}$/;
        if(!regex.test(phone)){
            error = "Mobile number is invalid";
                return error;
        }
       
    }
    
    return error;
}