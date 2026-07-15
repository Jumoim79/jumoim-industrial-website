import Image from "next/image";
import Link from "next/link";


export default function Hero() {


  return (

    <section className="hero">


      <div className="hero-image">

        <Image

          src="/images/home/hero-mold.webp"

          alt="JUMOIM precision mold manufacturing"

          fill

          priority

          sizes="100vw"

        />

      </div>



      <div className="hero-background">


        <div className="hero-content">


          <h1>
            Precision Mold & Advanced Manufacturing Solutions
          </h1>



          <p>
            JUMOIM provides precision plastic injection molds,
            metal stamping molds, CNC machining and metal
            3D printing solutions for global industrial customers.
          </p>



          <div className="hero-buttons">


            <Link

              href="/rfq"

              className="btn-primary"

            >

              Request Engineering Quote

            </Link>



            <a

              href="https://wa.me/"

              target="_blank"

              rel="noopener noreferrer"

              className="btn-secondary"

            >

              WhatsApp Engineer

            </a>


          </div>


        </div>


      </div>


    </section>

  );

}