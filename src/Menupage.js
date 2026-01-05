import menuImage from './menu.jpeg';

function Menupage(){
    return(
        <div>
            <img 
                style={{height: '600px', width: '400px'}} 
                src={menuImage} 
                alt="Menu"
            />
        </div>
    );
}

export default Menupage;
