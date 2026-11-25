import { useState } from "react";
import { Link } from "react-router-dom";

import logo_aparecida from "./../assets/img/logo/logo-aparecida.png";
import facebook_circle from "./../assets/img/logo/facebook-circle.png";
import instagram_circle from "./../assets/img/logo/instagram-circle.png";
import youtube_circle from "./../assets/img/logo/youtube-circle.png";

const Navbar = () => {
  const [menuMobile, setMenuMobile] = useState(false);
  const [paroquiaDesktop, setParoquiaDesktop] = useState(false);
  const [paroquiaMobile, setParoquiaMobile] = useState(false);

  const fecharMenus = () => {
    setMenuMobile(false);
    setParoquiaDesktop(false);
    setParoquiaMobile(false);
  };

  const ParoquiaLinks = ({ mobile = false }) => (
    <div
      className={
        mobile
          ? "mt-2 ml-3 flex flex-col gap-3 border-l-2 border-[#D9D9D9] pl-4"
          : "absolute left-0 top-full z-50 flex min-w-[210px] flex-col rounded-md border border-[#D9D9D9] bg-white py-2 text-left shadow-lg"
      }
    >
      <Link
        to="/paroquia/historia-da-paroquia"
        onClick={fecharMenus}
        className={
          mobile
            ? "py-1 text-sm hover:text-[#034389]"
            : "px-4 py-2 text-sm hover:bg-gray-100 hover:text-[#034389]"
        }
      >
        História da Paróquia
      </Link>
      <Link
        to="/paroquia/horarios-de-missa"
        onClick={fecharMenus}
        className={
          mobile
            ? "py-1 text-sm hover:text-[#034389]"
            : "px-4 py-2 text-sm hover:bg-gray-100 hover:text-[#034389]"
        }
      >
        Horários de Missa
      </Link>
      <Link
        to="/albuns"
        onClick={fecharMenus}
        className={
          mobile
            ? "py-1 text-sm hover:text-[#034389]"
            : "px-4 py-2 text-sm hover:bg-gray-100 hover:text-[#034389]"
        }
      >
        Álbuns
      </Link>
    </div>
  );

  const Chevron = ({ open }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.22 7.47a.75.75 0 0 1 1.06 0L10 11.19l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.53a.75.75 0 0 1 0-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );

  return (
    <header className="flex flex-col items-center">
      {/* MENU DESKTOP */}
      <div className="hidden w-full flex-col items-center lg:flex">
        <Link to="/" onClick={fecharMenus}>
          <img
            className="w-[271px] py-[14px]"
            src={logo_aparecida}
            alt="Logo Paróquia Nossa Senhora Aparecida"
          />
        </Link>

        <div className="relative flex h-[60px] w-full items-center justify-center border-b border-[#D9D9D9]">
          <nav aria-label="Menu principal">
            <ul className="flex list-none items-center gap-[30px]">
              <li className="text-[12px] font-bold">
                <Link to="/" onClick={fecharMenus}>Início</Link>
              </li>

              <li
                className="relative text-[12px] font-bold"
                onMouseEnter={() => setParoquiaDesktop(true)}
                onMouseLeave={() => setParoquiaDesktop(false)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 py-3"
                  aria-expanded={paroquiaDesktop}
                  aria-haspopup="true"
                  onClick={() => setParoquiaDesktop((open) => !open)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setParoquiaDesktop(false);
                  }}
                >
                  Paróquia
                  <Chevron open={paroquiaDesktop} />
                </button>

                {paroquiaDesktop && <ParoquiaLinks />}
              </li>

              <li className="text-[12px] font-bold">
                <Link to="/noticias" onClick={fecharMenus}>Notícias</Link>
              </li>

              <li className="text-[12px] font-bold">
                <Link to="/boletim-info" onClick={fecharMenus}>
                  Boletim Informativo
                </Link>
              </li>

              <li className="text-[12px] font-bold">
                <Link to="/contato" onClick={fecharMenus}>Contato</Link>
              </li>
            </ul>
          </nav>

          {/* REDES SOCIAIS E LOGIN */}
          <div className="absolute right-[100px] flex items-center gap-[12px]">
            <a
              href="https://www.youtube.com/@AparecidaJauSP"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube da Paróquia"
            >
              <img className="w-[23px]" src={youtube_circle} alt="" />
            </a>
            <a
              href="https://www.facebook.com/nsaparecidajahu"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook da Paróquia"
            >
              <img className="w-[23px]" src={facebook_circle} alt="" />
            </a>
            <a
              href="https://www.instagram.com/aparecidajau/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram da Paróquia"
            >
              <img className="w-[23px]" src={instagram_circle} alt="" />
            </a>
            <Link
              to="/login"
              className="flex h-[30px] w-[100px] items-center justify-center rounded-[20px] bg-[#034389] text-white"
            >
              Login
            </Link>
          </div>
        </div>
      </div>

      {/* CABEÇALHO MOBILE */}
      <div className="flex w-full items-center justify-between px-[20px] lg:hidden">
        <Link to="/" onClick={fecharMenus}>
          <img
            className="w-[180px]"
            src={logo_aparecida}
            alt="Logo Paróquia Nossa Senhora Aparecida"
          />
        </Link>

        <button
          type="button"
          onClick={() => setMenuMobile((open) => !open)}
          className="flex flex-col gap-[5px] p-2"
          aria-label={menuMobile ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuMobile}
        >
          <span className="h-[3px] w-[28px] rounded-full bg-[#034389]" />
          <span className="h-[3px] w-[28px] rounded-full bg-[#034389]" />
          <span className="h-[3px] w-[28px] rounded-full bg-[#034389]" />
        </button>
      </div>

      {/* MENU MOBILE */}
      {menuMobile && (
        <div className="mt-[15px] w-full px-[20px] lg:hidden">
          <nav aria-label="Menu principal mobile" className="flex flex-col gap-[15px]">
            <Link to="/" onClick={fecharMenus}>Início</Link>

            <div>
              <button
                type="button"
                className="flex w-full items-center justify-between py-1 text-left"
                onClick={() => setParoquiaMobile((open) => !open)}
                aria-expanded={paroquiaMobile}
              >
                <span>Paróquia</span>
                <Chevron open={paroquiaMobile} />
              </button>
              {paroquiaMobile && <ParoquiaLinks mobile />}
            </div>

            <Link to="/noticias" onClick={fecharMenus}>Notícias</Link>
            <Link to="/boletim-info" onClick={fecharMenus}>
              Boletim Informativo
            </Link>
            <Link to="/contato" onClick={fecharMenus}>Contato</Link>

            {/* REDES SOCIAIS MOBILE */}
            <div className="flex items-center gap-[12px] pt-[10px]">
              <a
                href="https://www.youtube.com/@AparecidaJauSP"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube da Paróquia"
              >
                <img className="w-[30px]" src={youtube_circle} alt="" />
              </a>
              <a
                href="https://www.facebook.com/nsaparecidajahu"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook da Paróquia"
              >
                <img className="w-[30px]" src={facebook_circle} alt="" />
              </a>
              <a
                href="https://www.instagram.com/aparecidajau/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram da Paróquia"
              >
                <img className="w-[35px]" src={instagram_circle} alt="" />
              </a>
            </div>

            <Link
              to="/login"
              onClick={fecharMenus}
              className="mt-[10px] flex h-[35px] w-[120px] items-center justify-center rounded-[20px] bg-[#034389] text-white"
            >
              Área ADM
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
