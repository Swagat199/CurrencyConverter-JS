 let list=document.querySelectorAll("select")
 const BASE_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"
 let frmcur="AED"
 let tocur="AED"
 let input=document.querySelector("input")

for(let val in countryList)
{
    list[0].innerHTML+=`<option value=${val}>${val}</option`
    list[1].innerHTML+=`<option value=${val}>${val}</option`
 } 
 list[0].addEventListener("change",(evt)=>
 {
      console.log(evt.target.id);
      changeFlag(evt.target.value,evt.target.id);   
 })
  list[1].addEventListener("change",(evt)=>{
      changeFlag(evt.target.value,evt.target.id);
      console.log(evt.target.id);
 })
const changeFlag=(target,id)=>
 {
   for(let c in countryList)
   {
    if(c==target&&id==1)
    {  frmcur=target
      country=countryList[c] 
      document.querySelector(`.img${id}`).setAttribute("src",`https://flagsapi.com/${country}/flat/64.png`)
    }
    else if(c==target&&id==2)
    {
      tocur=target
      country=countryList[c] 
      document.querySelector(`.img${id}`).setAttribute("src",`https://flagsapi.com/${country}/flat/64.png`)
    }
} 
 }
  document.querySelector(".btn").addEventListener("click",async (evt)=>{
  evt.preventDefault()
  const URL=`${BASE_URL}/${frmcur.toLowerCase()}.json`
  let rate = await fetch(URL);
  let data = await rate.json();
  console.log(data);
  console.log(data[frmcur.toLowerCase()][tocur.toLowerCase()]);
  let finalres=((input.value)*(data[frmcur.toLowerCase()][tocur.toLowerCase()])).toFixed(2)
  document.querySelector(".conv-val").innerText=`${input.value} ${frmcur} = ${finalres} ${tocur} `
})
