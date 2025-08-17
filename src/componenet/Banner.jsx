import Carousel from 'react-bootstrap/Carousel';


var slideData = [
    {
        id: 1,
        image: require("../Assets/image/abt_banner.png"),
        title: "The perfect line is here",
        description: "loren ipsum hhdbf rrrsksn fjg ak gi gngje vjg dhkv vgnf fjfnghndj bjgndhr gkbng jhjh hjfndbv gjhjhmh ggjg gjgjjgmgfjbj",
        link: "https://react-bootstrap.netlify.app/docs/components/carousel",
    },
    {
        id: 2,
        image: require("../Assets/image/slider_02.png"),
        title: "The perfect line is here",
        description: "loren ipsum hhdbf rrrsksn fjg ak gi gngje vjg dhkv vgnf fjfnghndj bjgndhr gkbng jhjh hjfndbv gjhjhmh ggjg gjgjjgmgfjbj",
        link: "https://react-bootstrap.netlify.app/docs/components/carousel",
    },
    {
        id: 1,
        image: require("../Assets/image/slider_03.png"),
        title: "The perfect line is here",
        description: "loren ipsum hhdbf rrrsksn fjg ak gi gngje vjg dhkv vgnf fjfnghndj bjgndhr gkbng jhjh hjfndbv gjhjhmh ggjg gjgjjgmgfjbj",
        link: "https://react-bootstrap.netlify.app/docs/components/carousel",
    },
]
export default function Banner(){
    return(
        <>
        <section className='home-slide'>
          <Carousel>
            {
                slideData.map( data => {
                    return(
                           <Carousel.Item key={data.id}>
                           <img src={data.image} alt={'Slide' + data.id} />
                            <Carousel.Caption>
                            <h3>{data.title}</h3>
                            <p>{data.description}</p>
                            </Carousel.Caption>
                        </Carousel.Item>
                    )
                })
            }
   
      
    </Carousel>
    </section>
        </>
    );
}