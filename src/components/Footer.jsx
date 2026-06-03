function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4 border-top border-secondary" id="Footer">
      <div className="container">
        <div className="row text-center text-md-start">
          <div className="col-md-6 mb-3 mb-md-0">
            <h5 className="text-info fw-bold mb-3">Contact Us</h5>
            <ul className="list-unstyled mx-5 ">
              <li className="mb-2">
                <span className="text-white fw-semibold">Email:</span>   riot.fsbm@gmail.com

              </li>
              <li className="mb-2">
                <span className="text-white fw-semibold">Faculty:</span> FSBM
              </li>
            </ul>
          </div>
          <div className="col-md-6 text-md-end">
            <h5 className="text-info fw-bold mb-3">Follow Our Journey</h5>
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a href="https://www.instagram.com/criot.fsbm" className="text-white text-decoration-none bg-secondary px-3 py-2 rounded hover:bg-info transition">Instagram</a>
            </div>
          </div>

        </div>

        {/* Str l-Khra dyl l-Copyright */}
        <hr className="bg-secondary my-3" />
        <div className="text-center  small">
          © {new Date().getFullYear()} Club Criot robotique et iot
        </div>

      </div>
    </footer>
  );
}

export default Footer;