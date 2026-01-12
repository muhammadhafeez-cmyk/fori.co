import './Home.css';
import About from '../../Components/About/About';
import ForiBanner from '../../Components/ForiBanner/ForiBanner';
import Mission from '../../Components/Mission/Mission';
import API from '../../Components/API/API';
import Services from '../../Components/services/services';
import ImageComp from '../../Components/ImageComp/ImageComp';
import OurPartners from '../../Components/OurParteners/OurPartners';
import Partners from '../../Components/Partners/Partners';
import MobileNav from '../../Components/MobileNav/MobileNav';
import ContactUs from '../../Components/Contact_Us/ContactUs';
import ForiShare from '../../Components/ForiShare/ForiShare';
import ProductsSection from '../../Components/ProductsSection/ProductsSection';
import ScrollProgress from '../../Components/ScrollProgress/ScrollProgress';

/* New Sections */
import CaseStudies from '../../Components/CaseStudies/CaseStudies';
import Testimonials from '../../Components/Testimonials/Testimonials';
import FAQ from '../../Components/FAQ/FAQ';
import Resources from '../../Components/Resources/Resources';

function Home() {
  return (
    <div className="Home">
      {/* Mobile Navigation */}
      <MobileNav />

      {/* Hero / Banner */}
      <ForiBanner />

      {/* About & Mission */}
      <About />
      <Mission />

      {/* Images / API / Products */}
      <ImageComp sectionName="one" />
      <API />
      <ProductsSection />
      <ForiShare />

      {/* Expertise & Services */}
      <Services />

      {/* ====== NEW SECTIONS ====== */}
      {/* Resources Section right after Expertise & Services */}
      <Resources />

      {/* Case Studies Section */}
      <CaseStudies />

      {/* Testimonials Section */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />
      {/* ========================== */}

      {/* Partners */}
      <Partners />
      <OurPartners />

      {/* Contact */}
      <ContactUs />

      {/* Scroll Progress */}
      <ScrollProgress bgColor="rgba(255,255,255,0.9)" gradientColor="#9c9c9c" />
    </div>
  );
}

export default Home;
