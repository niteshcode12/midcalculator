const btn = document.querySelectorAll('button');
const input = document.querySelector('input');
let string = "";

Array.from(btn).forEach((button) => {
    button.addEventListener ('click' ,(e) =>{
        let result = e.target.innerHTML;
        if(result === "=") {
            string = eval(string)
            input.value = string
            
        }else if(result === "AC"){
            string = ""
            input.value = string
        }else if (result === "DEL"){
            string = string.slice(0, -1)
            input.value = string
        }else {
            string += result
            input.value = string;
        }
    });
})