import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './QR.css'
import '../ImpactApi/ImpactApi.css'
import Loading from '../../Components/Loading/Loading'


function QR() {
  const [data, setData] = useState({ url: '', email: '', width: '' });
  const [responsekey, setResponsekey] = useState('');
  const [imgData, setImgData] = useState('');
  const [Spinner,setSpinner]=useState(false);
  const [loading, setLoading] = useState(false);


  const valueUpdater = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault()
      const {url,width} = data
      if(url==='' || width===''){
        toast.info('Please fill all fields')
      }
      else{
        setLoading(true)
        const response = await axios.post('https://backend.fori.co/qr/generateQR', data);
        const responseData = response.data;
        const key = responseData.key;
        setResponsekey(key);
      }
  };


  const getImage = async () => {
    try {
      console.log('inside');
      const response = await axios.get(`https://backend.fori.co/qr/getQRkey/${responsekey}`, { responseType: 'arraybuffer' });
      const buffer = new Uint8Array(response.data);
      console.log(response.data);
      const binary = buffer.reduce((data, byte) => data + String.fromCharCode(byte), '');
      const base64 = btoa(binary);
      const imageData = `data:image/png;base64,${base64}`;
      setImgData(imageData);
      setLoading(false)

    } catch (error) {
      console.error('Error retrieving image:', error);
    }
  };

  const linkRef = useRef(null); // Create a ref for the anchor tag

  useEffect(() => {
    getImage();
  }, [responsekey,Spinner]);

  return (
    <section className="qr">
        {/* <h2>It's now or never</h2> */}
      <div className='container'>
        <form className='form card_layout'>
          <div className="TextBox card_layout">
            <h1>Create your QR Code!</h1>
          </div>


          <div className="Selection_div">
              <div className='kmsshared'>
                <h4 className='QRh4'>Enter your url</h4>
                <input className='QRurl' placeholder="url" type="text" id="url" name="url" value={data.url} onChange={valueUpdater} />
              </div>
            {/* <span>
              <div className='individualInput'>
                <label>Enter your email</label>
                <input placeholder="email" type="email" id="email" name="email" value={data.email} onChange={valueUpdater} />
              </div>
            </span>
            <br /> */}
              <div className='kmsshared'>
                <h4 className='QRh4'>Enter required width</h4>
                <input placeholder="width" type="number" min="1" id="width" name="width" value={data.width} onChange={valueUpdater} />
              </div>
          </div>
            <button type="submit" className="btn btn_primary calculate_btn" onClick={submit}>Create</button>
        </form>

      <div className='downloadDiv'>
      {loading ? (
        <Loading/> // Render the loader when loading is true
      ) : imgData ? (
        <div>
          <div>
            <img src={imgData} alt="QR Code" />
          </div>
          <a ref={linkRef} href={imgData} download="qrcode.png" style={{ display: 'none' }}></a>
            <button className="btn btn_primary calculate_btn" onClick={() => linkRef.current.click()}>Download</button>
        </div>
      ) : null}

      </div>
    </div>
  </section>
  );
}

export default QR;