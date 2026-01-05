import fooda from './fooda.jpg'
import foodb from './foodb.jpg'
import foodc from './foodc.jpg'
import foodd from './foodd.jpg'
import foode from './foode.jpg'
function gallery(){
  return(
    
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ padding:"10px", color: "#070505ff" }}>Flavors in Frames</h1>
<div class="container text-center">
  <div class="row">
    <div class="col">
      <img style={{height:"300px", width:"530px"}} src={fooda}/>
    </div>
    <div class="col">
      <img style={{height:"300px", width:"550px"}} src={foodb}/>
    </div>
  </div>
  <div class="row">
    <div class="col">
      <img style={{height:"300px", width:"350px"}} src={foodc}/>
    </div>
    <div class="col">
      <img style={{height:"300px", width:"350px"}} src={foodd}/>
    </div>
    <div class="col">
      <img style={{height:"300px", width:"350px"}} src={foode}/>
    </div>
  </div>
</div>
</div>
  );
}
export default gallery;