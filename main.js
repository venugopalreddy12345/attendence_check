const myForm=document.querySelector('#myform')
const p=document.querySelector('#percentage')
const t=document.querySelector('#sessions')
const a=document.querySelector('#attended')
myForm.addEventListener('submit',onsub)
function onsub(e){
    e.preventDefault();

    let percent = Number(p.value);
    let total = Number(t.value);
    let attended = Number(a.value);

    let required = Math.ceil((percent / 100) * total);

    document.getElementById('button').innerHTML = '<h3> the remaining sessions '+required+'</h3>';

    alert("The remaining sessions you need to attend is " + (required - attended));
}
