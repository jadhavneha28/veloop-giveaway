import iphoneImage from '../assets/images/iphone.png'
import watchImage from '../assets/images/watch.png'
import airpodsImage from '../assets/images/airpods.png'



function GiveawayCards(){
    return(

        <section id="giveaways" className="giveaways">
            <div className="section-heading">
                <h2>Explore Giveaways</h2>
                <p>Discover exciting rewards and join your favourite giveaways.</p>
            </div>

              <div className="giveaway-container">
                <div className="giveaway-card">
                    <img src={iphoneImage}alt='iPhone'className='prize-image'/>
                    <h3>iPhone Giveaway</h3>
                    <p>win an exciting new iphone.</p>
                    <button>Join Now</button>
                </div>
                 
                 <div className="giveaway-card">
                  <img src={watchImage}alt='Apple Watch'className='prize-image'/>
                    <h3>Apple Watch Giveaway</h3>
                    <p>Get  a chance to win an Apple Watch.</p>
                    <button>Join Now</button>
                </div>

                <div className="giveaway-card">
                   <img src={airpodsImage}alt='AirPods'className='prize-image'/>
                    <h3>AirPods Giveaway</h3>
                    <p>Enjoy your music with new AirPods.</p>
                    <button>Join Now</button>
                </div>

              </div>
        </section>
    )
}
export default GiveawayCards