function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4 border-top border-secondary">
      <div className="container">
        <div className="row text-center text-md-start">
          <div className="col-md-6 mb-3 mb-md-0">
            <h5 className="text-info fw-bold mb-3">Contact Us</h5>
            <ul className="list-unstyled mx-5 ">
              <li className="mb-2">
                <span className="text-white fw-semibold">Email:</span> roboclub@univ.ma
              </li>
              <li className="mb-2">
                <span className="text-white fw-semibold">Faculty:</span> Faculty of Sciences, Lab 4
              </li>
              <li>
                <span className="text-white fw-semibold">Phone:</span> +212 600-000000
              </li>
            </ul>
          </div>
          <div className="col-md-6 text-md-end">
            <h5 className="text-info fw-bold mb-3">Follow Our Journey</h5>
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a href="https://instagram.com" className="text-white text-decoration-none bg-secondary px-3 py-2 rounded hover:bg-info transition">Instagram</a>
              <a href="https://linkedin.com" className="text-white text-decoration-none bg-secondary px-3 py-2 rounded hover:bg-info transition">LinkedIn</a>
              <a href="https://github.com" className="text-white text-decoration-none bg-secondary px-3 py-2 rounded hover:bg-info transition">GitHub</a>
            </div>
          </div>

        </div>

        {/* Str l-Khra dyl l-Copyright */}
        <hr className="bg-secondary my-3" />
        <div className="text-center  small">
          © {new Date().getFullYear()} RoboClub
        </div>

      </div>
    </footer>
  );
}

export default Footer;