import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Slider from "react-slick";

var appImg = [
    {
        id: 1,
        img: require("../Assets/image/Blog_01.png"),
        link: "https://react-bootstrap.netlify.app/docs/components/carousel",
        details: "Blog 01"
    },
    {
        id: 2,
        img: require("../Assets/image/Blog_02.png"),
        link: "https://react-bootstrap.netlify.app/docs/components/carousel",
        details: "Blog 02"
    },
    {
        id: 3,
         img: require("../Assets/image/Blog_03.png"),
        link: "https://react-bootstrap.netlify.app/docs/components/carousel",
        details: "Blog 03"
    },
    {
        id: 4,
         img: require("../Assets/image/Blog_04.png"),
        link: "https://react-bootstrap.netlify.app/docs/components/carousel",
        details: "Blog 04"
    },
]


export default function Gallery (){
    var settings = {
    dots: true,
    nav:false,
    infinite: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    margin:20,
  };
    return(
        <>
        <section className='gallery'>
             <Container>
                 <div className="mid-head text-center mb-4">
                <h2>Gallery</h2>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo ad, </p>
                </div>
                <Row>
                    <Slider {...settings}>
                    {
                    appImg.map(serviceImg => {
                        return(
                         <Col xs={12} md={4} key={serviceImg.id} className='img-wrap'>
                            <div className="mnx">
                    <a href={serviceImg.link}> <img src={serviceImg.img} /> </a>   
                    </div>
                    <div className="mx-des">
                        {serviceImg.details}
                    </div>
                       </Col>
                       )
                    })
                    }
                    </Slider>
                </Row>
             </Container>
        </section>
        </>
    )
}