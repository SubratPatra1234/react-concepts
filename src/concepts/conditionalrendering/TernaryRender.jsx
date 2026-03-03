const TernaryRender = () =>{

  let value = true
  let per = 85
  let theme = "light"
  return(
    <div>
      {
        value?<h1>hello</h1>:<h1>bye</h1>
      }
      {
        per>=90?<p>A grade</p>:(per<=90 && per>=80)?<p>B grade</p>:(per<=80 && per>=60)?<p>C grade</p>:<p>fail</p>
      }
      <h1 style={theme==="dark"?{backgroundColor:"red"}:{backgroundColor:"blue"}}>sundari</h1>

      <div className={`box ${theme==="dark"?"dark":"light"}`}></div>
    </div>
  )
}
export default TernaryRender