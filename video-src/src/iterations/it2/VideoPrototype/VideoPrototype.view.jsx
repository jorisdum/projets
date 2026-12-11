// Generated from the design canvas (Main.dc.html): markup for VideoPrototype.
// The state/behaviour lives in ./VideoPrototype.jsx; `v` is what its renderVals() returns.
import { Fragment } from 'react';
import { DS } from '../../../design-system/ds';
import { css, hostStyle, s, t } from '../../../lib/dc';

const DEVICE_FRAME_CLASS = { tablet: 'lt-wide lt-tab', desktop: 'lt-wide lt-desk' };
const SELF_BOARD = { tablet: 'Tablet.dc.html', desktop: 'Desktop.dc.html' };

export default function VideoPrototypeView(v) {
  return (
    <>
      <div
        data-ltroot="1"
        data-w={v.rootW}
        data-h={v.rootH}
        style={{
          '--lt-colw': `${s(v.colWpx)}`,
          width: `${s(v.rootW)}px`,
          height: `${s(v.rootH)}px`,
          display: 'flex',
          background: 'var(--background-secondary-enable)',
          fontFamily: 'var(--font-sans)',
          color: 'var(--content-base-enable)',
        }}
      >
        <nav
          aria-label="Menu de la présentation"
          style={{
            width: '230px',
            flex: 'none',
            padding: '28px 14px 20px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            fontFamily: 'var(--font-sans)',
            overflowY: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          <p
            style={{
              margin: '0 0 6px 12px',
              fontSize: 'var(--text-xs-font-size)',
              lineHeight: 'var(--text-xs-line-height)',
              fontWeight: '600',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: 'var(--content-secondary-enable)',
            }}
          >
            Home et vidéo
          </p>
          {(v.protoMenu || []).map((pm1, i1) => (
            <Fragment key={i1}>
              <a href={SELF_BOARD[v.$props?.device] || "Main.dc.html"} onClick={pm1?.go} aria-current={pm1?.cur} style={css(pm1?.style)}>
                {t(pm1?.label)}
              </a>
            </Fragment>
          ))}
          <p
            style={{
              margin: '14px 0 6px 12px',
              fontSize: 'var(--text-xs-font-size)',
              lineHeight: 'var(--text-xs-line-height)',
              fontWeight: '600',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: 'var(--content-secondary-enable)',
            }}
          >
            Appareils
          </p>
          {(v.devLinks || []).map((dl2, i2) => (
            <Fragment key={i2}>
              <a href={dl2?.href} aria-current={dl2?.cur} style={css(dl2?.style)}>
                {t(dl2?.label)}
              </a>
            </Fragment>
          ))}
          <p
            style={{
              margin: '14px 0 6px 12px',
              fontSize: 'var(--text-xs-font-size)',
              lineHeight: 'var(--text-xs-line-height)',
              fontWeight: '600',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: 'var(--content-secondary-enable)',
            }}
          >
            Explorations
          </p>
          <a
            href="ArticleAugmente.dc.html"
            aria-current="false"
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 'var(--text-sm-font-size)',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              background: 'transparent',
              color: 'var(--content-base-enable)',
              fontWeight: '500',
            }}
          >
            Article augmenté
          </a>
          <a
            href="DeskShort.dc.html"
            aria-current="false"
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 'var(--text-sm-font-size)',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              background: 'transparent',
              color: 'var(--content-base-enable)',
              fontWeight: '500',
            }}
          >
            Miniature vidéo · Outil du desk
          </a>
          <p
            style={{
              margin: '14px 0 6px 12px',
              fontSize: 'var(--text-xs-font-size)',
              lineHeight: 'var(--text-xs-line-height)',
              fontWeight: '600',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: 'var(--content-secondary-enable)',
            }}
          >
            Archives
          </p>
          <button onClick={v.openMosaicArchive} style={css(v.mosArchStyle)}>
            Page Vidéo · mosaïque
          </button>
          <a
            href="PlaceVideo.dc.html"
            aria-current="false"
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 'var(--text-sm-font-size)',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              background: 'transparent',
              color: 'var(--content-base-enable)',
              fontWeight: '500',
            }}
          >
            Place de la vidéo
          </a>
        </nav>
        <div
          className={DEVICE_FRAME_CLASS[v.$props?.device] || "lt-phonedev"}
          data-fs={v.fsStr}
          style={{ position: 'relative', flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <div
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '6px',
            }}
          >
            <button
              data-orient="1"
              onClick={v.toggleOrient}
              aria-pressed={v.landPressed}
              disabled={v.orientOff}
              style={{
                height: '40px',
                padding: '0 14px 0 10px',
                border: '1px solid var(--border-base-enable)',
                borderRadius: '9999px',
                background: 'var(--background-base-enable)',
                color: 'var(--content-base-enable)',
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-sm-font-size)',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                opacity: `${s(v.orientOpacity)}`,
              }}
            >
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="7" y="3" width="10" height="18" rx="2" />
                <path d="M20 9a8 8 0 0 1-2 7.5M18 16.5V13M18 16.5h-3.5" />
              </svg>
              {t(v.orientLabel)}
            </button>
            {v.onHomePage ? (
              <>
                <button
                  aria-pressed={v.revueBtn?.on}
                  onClick={v.revueBtn?.go}
                  style={{
                    marginTop: '14px',
                    height: '36px',
                    padding: '0 14px',
                    border: '1px solid var(--border-base-enable)',
                    borderRadius: '9999px',
                    background: `${s(v.revueBtn?.bg)}`,
                    color: `${s(v.revueBtn?.fg)}`,
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--text-sm-font-size)',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Revue du matin / du soir
                </button>
              </>
            ) : null}
            {v.onRevue ? (
              <>
                <div
                  role="radiogroup"
                  aria-label="Édition de la revue"
                  style={{
                    marginTop: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '6px',
                    maxWidth: '220px',
                  }}
                >
                  <span
                    style={{
                      fontSize: 'var(--text-xs-font-size)',
                      lineHeight: 'var(--text-xs-line-height)',
                      fontWeight: '600',
                      color: 'var(--content-base-enable)',
                    }}
                  >
                    Revue
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '4px',
                      padding: '4px',
                      borderRadius: '9999px',
                      background: 'var(--background-secondary-enable)',
                    }}
                  >
                    {(v.revModes || []).map((rm3, i3) => (
                      <Fragment key={i3}>
                        <button role="radio" onClick={rm3?.go} aria-checked={rm3?.on} style={css(rm3?.style)}>
                          {t(rm3?.label)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <span
                    style={{
                      fontSize: 'var(--text-xs-font-size)',
                      lineHeight: 'var(--text-xs-line-height)',
                      color: 'var(--content-secondary-enable)',
                      textAlign: 'right',
                    }}
                  >
                    Swipe ou molette dans le lecteur pour passer à la vidéo suivante.
                  </span>
                </div>
              </>
            ) : null}
            {v.onPushScr ? (
              <>
                <div
                  role="radiogroup"
                  aria-label="Système de la notification"
                  style={{
                    marginTop: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '6px',
                    maxWidth: '230px',
                  }}
                >
                  <span
                    style={{
                      fontSize: 'var(--text-xs-font-size)',
                      lineHeight: 'var(--text-xs-line-height)',
                      fontWeight: '600',
                      color: 'var(--content-base-enable)',
                    }}
                  >
                    Système
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '4px',
                      padding: '4px',
                      borderRadius: '9999px',
                      background: 'var(--background-secondary-enable)',
                    }}
                  >
                    {(v.pushOSModes || []).map((po4, i4) => (
                      <Fragment key={i4}>
                        <button role="radio" onClick={po4?.go} aria-checked={po4?.on} style={css(po4?.style)}>
                          {t(po4?.label)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <span
                    style={{
                      fontSize: 'var(--text-xs-font-size)',
                      lineHeight: 'var(--text-xs-line-height)',
                      color: 'var(--content-secondary-enable)',
                      textAlign: 'right',
                    }}
                  >
                    iOS : appui long sur la notification pour lancer la vidéo. Android : chevron pour déplier.
                  </span>
                  {v.onPushAnd ? (
                    <>
                      <span
                        style={{
                          marginTop: '8px',
                          fontSize: 'var(--text-xs-font-size)',
                          lineHeight: 'var(--text-xs-line-height)',
                          fontWeight: '600',
                          color: 'var(--content-base-enable)',
                        }}
                      >
                        Aperçu Android
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Aperçu Android"
                        style={{
                          display: 'flex',
                          gap: '4px',
                          padding: '4px',
                          borderRadius: '9999px',
                          background: 'var(--background-secondary-enable)',
                        }}
                      >
                        {(v.pushAndModes || []).map((pa5, i5) => (
                          <Fragment key={i5}>
                            <button role="radio" onClick={pa5?.go} aria-checked={pa5?.on} style={css(pa5?.style)}>
                              {t(pa5?.label)}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            {v.onFmt ? (
              <>
                <div
                  role="radiogroup"
                  aria-label="Format de la vidéo"
                  style={{
                    marginTop: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '6px',
                  }}
                >
                  <span
                    style={{
                      fontSize: 'var(--text-xs-font-size)',
                      lineHeight: 'var(--text-xs-line-height)',
                      fontWeight: '600',
                      color: 'var(--content-base-enable)',
                    }}
                  >
                    Format
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '4px',
                      padding: '4px',
                      borderRadius: '9999px',
                      background: 'var(--background-secondary-enable)',
                    }}
                  >
                    {(v.fmtModes || []).map((fm6, i6) => (
                      <Fragment key={i6}>
                        <button
                          role="radio"
                          aria-checked={fm6?.on}
                          aria-disabled={fm6?.dis}
                          onClick={fm6?.go}
                          style={{
                            height: '32px',
                            padding: '0 12px',
                            border: '0',
                            borderRadius: '9999px',
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'var(--text-sm-font-size)',
                            fontWeight: '500',
                            cursor: `${s(fm6?.cur)}`,
                            opacity: `${s(fm6?.op)}`,
                            background: `${s(fm6?.bg)}`,
                            color: `${s(fm6?.fg)}`,
                          }}
                        >
                          {t(fm6?.label)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
          </div>
          <div
            style={{
              padding: `${s(v.framePad)}px`,
              background: 'var(--background-static-dark-raised)',
              borderRadius: `${s(v.frameR)}px`,
              boxShadow: 'var(--shadow-2xl)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {v.isDeskDev ? (
              <>
                <div
                  aria-hidden="true"
                  style={{
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0 14px',
                    background: 'var(--background-secondary-enable)',
                    borderRadius: '12px 12px 0 0',
                    color: 'var(--content-secondary-enable)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--text-xs-font-size)',
                  }}
                >
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: 'var(--border-base-enable)',
                    }}
                  />
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: 'var(--border-base-enable)',
                    }}
                  />
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: 'var(--border-base-enable)',
                    }}
                  />
                  <span
                    style={{
                      flex: '1',
                      maxWidth: '520px',
                      margin: '0 auto',
                      height: '26px',
                      borderRadius: '9999px',
                      background: 'var(--background-base-enable)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    letemps.ch
                  </span>
                  <span style={{ width: '60px' }} />
                </div>
              </>
            ) : null}
            <div
              className={`${s(v.touchCls)} lt-phone`}
              style={{
                position: 'relative',
                overflow: 'hidden',
                width: `${s(v.fw)}px`,
                height: `${s(v.fh)}px`,
                borderRadius: `${s(v.innerR)}`,
                background: 'var(--background-page-base)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'width .5s ease, height .5s ease',
              }}
            >
              {v.showIsland ? (
                <>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      zIndex: '60',
                      left: '50%',
                      top: '11px',
                      transform: 'translateX(-50%)',
                      width: '120px',
                      height: '34px',
                      borderRadius: '20px',
                      background: 'var(--background-static-dark-raised)',
                    }}
                  />
                </>
              ) : null}
              {v.isDeskDev ? (
                <>
                  <header
                    className="lt-deskhdr"
                    style={{
                      flex: 'none',
                      position: 'relative',
                      zIndex: '60',
                      background: 'var(--background-base-enable)',
                      borderBottom: '1px solid var(--border-secondary-enable)',
                      fontFamily: 'var(--font-sans)',
                    }}
                  >
                    <div
                      style={{
                        height: '64px',
                        display: 'grid',
                        gridTemplateColumns: '1fr auto 1fr',
                        alignItems: 'center',
                        maxWidth: '1040px',
                        margin: '0 auto',
                        padding: '0 0',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: 'var(--content-base-enable)',
                        }}
                      >
                        <button
                          aria-label="Menu"
                          style={{
                            height: '40px',
                            padding: '0 10px',
                            border: '0',
                            background: 'transparent',
                            color: 'inherit',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'var(--text-sm-font-size)',
                            fontWeight: '500',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Menu" size="20" />
                          Menu
                        </button>
                        <button
                          aria-label="Rechercher"
                          style={{
                            width: '40px',
                            height: '40px',
                            border: '0',
                            background: 'transparent',
                            color: 'inherit',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Search" size="20" />
                        </button>
                      </div>
                      <button
                        onClick={v.goHomeDesk}
                        aria-label="Le Temps, accueil"
                        style={{ border: '0', padding: '0', background: 'transparent', cursor: 'pointer' }}
                      >
                        <img
                          src="media/daa83a36bd4b2e064404085c2a28ae9b.svg"
                          alt="Le Temps"
                          style={{ width: '170px', height: '26px', objectFit: 'contain', display: 'block' }}
                        />
                      </button>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                        <button
                          aria-label="Se connecter"
                          style={{
                            height: '40px',
                            padding: '0 10px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'var(--text-sm-font-size)',
                            fontWeight: '500',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="User" size="20" />
                          Se connecter
                        </button>
                        <DS.Button variant="premium" size="sm">
                          S’abonner
                        </DS.Button>
                      </div>
                    </div>
                    <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
                      <DS.Tabs selected={v.deskTab} onSelect={v.tabSelect} />
                    </div>
                  </header>
                </>
              ) : null}
              {v.fsOn ? (
                <>
                  <button
                    onClick={v.toggleFs}
                    className="lt-fsx"
                    aria-label="Quitter le plein écran (Échap)"
                    style={{
                      position: 'absolute',
                      zIndex: '99',
                      top: '16px',
                      right: '16px',
                      height: '40px',
                      padding: '0 14px 0 10px',
                      border: '0',
                      borderRadius: '9999px',
                      background: 'var(--background-scrim)',
                      color: 'var(--content-static-light)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'var(--text-sm-font-size)',
                      fontWeight: '500',
                      cursor: 'pointer',
                    }}
                  >
                    <DS.Glyph name="Reduce" size="20" />
                    Échap pour quitter
                  </button>
                </>
              ) : null}
              <div
                style={{ position: 'relative', flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}
              >
                {v.dplOn ? (
                  <>
                    <div
                      style={{
                        position: 'absolute',
                        zIndex: '52',
                        top: '16px',
                        left: 'calc(50% - 480px)',
                        width: '960px',
                        height: '44px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'var(--content-static-light)',
                        fontFamily: 'var(--font-sans)',
                      }}
                    >
                      <button
                        onClick={v.openCats}
                        aria-label="En continu : toutes les vidéos par date"
                        style={{
                          height: '44px',
                          padding: '0 16px 0 12px',
                          border: '0',
                          borderRadius: '9999px',
                          background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                          color: 'var(--content-static-light)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: 'var(--text-sm-font-size)',
                          fontWeight: '600',
                          cursor: 'pointer',
                        }}
                      >
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 640 640" fill="currentColor">
                          <path d="M320 128C426 128 512 214 512 320C512 426 426 512 320 512C254.8 512 197.1 479.5 162.4 429.7C152.3 415.2 132.3 411.7 117.8 421.8C103.3 431.9 99.8 451.9 109.9 466.4C156.1 532.6 233 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C234.3 64 158.5 106.1 112 170.7L112 144C112 126.3 97.7 112 80 112C62.3 112 48 126.3 48 144L48 256C48 273.7 62.3 288 80 288L104.6 288C105.1 288 105.6 288 106.1 288L192.1 288C209.8 288 224.1 273.7 224.1 256C224.1 238.3 209.8 224 192.1 224L153.8 224C186.9 166.6 249 128 320 128zM344 216C344 202.7 333.3 192 320 192C306.7 192 296 202.7 296 216L296 320C296 326.4 298.5 332.5 303 337L375 409C384.4 418.4 399.6 418.4 408.9 409C418.2 399.6 418.3 384.4 408.9 375.1L343.9 310.1L343.9 216z" />
                        </svg>
                        En continu
                      </button>
                      <span style={{ flex: '1' }} />
                      <button
                        onClick={v.toggleMute}
                        aria-label={v.muteLabel}
                        style={{
                          width: '44px',
                          height: '44px',
                          border: '0',
                          borderRadius: '9999px',
                          background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                          color: 'var(--content-static-light)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        {v.muted ? (
                          <>
                            <DS.Glyph name="Mute" size="22" />
                          </>
                        ) : null}
                        {v.unmuted ? (
                          <>
                            <DS.Glyph name="Volume" size="22" />
                          </>
                        ) : null}
                      </button>
                      {v.dplFs ? (
                        <>
                          <button
                            onClick={v.toggleFs}
                            aria-label="Plein écran"
                            title="Plein écran (Échap pour quitter)"
                            style={{
                              width: '44px',
                              height: '44px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <DS.Glyph name="Expand" size="22" />
                          </button>
                        </>
                      ) : null}
                      <button
                        onClick={v.goHome}
                        aria-label="Fermer la vidéo"
                        style={{
                          width: '44px',
                          height: '44px',
                          border: '0',
                          borderRadius: '9999px',
                          background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                          color: 'var(--content-static-light)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <DS.Glyph name="Close" size="22" />
                      </button>
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        zIndex: '52',
                        top: '342px',
                        left: 'calc(50% + 504px)',
                        transform: 'translateY(-50%)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                      }}
                    >
                      <button
                        onClick={v.goPrev}
                        aria-label="Vidéo précédente"
                        title="Vidéo précédente (↑)"
                        style={{
                          width: '52px',
                          height: '52px',
                          border: '0',
                          borderRadius: '9999px',
                          background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                          color: 'var(--content-static-light)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <DS.Glyph name="ArrowUp" size="22" />
                      </button>
                      <button
                        onClick={v.goNext}
                        aria-label="Vidéo suivante"
                        title="Vidéo suivante (↓)"
                        style={{
                          width: '52px',
                          height: '52px',
                          border: '0',
                          borderRadius: '9999px',
                          background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                          color: 'var(--content-static-light)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <DS.Glyph name="ArrowDown" size="22" />
                      </button>
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        zIndex: '52',
                        top: '616px',
                        left: 'calc(50% - 480px)',
                        width: '960px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        color: 'var(--content-static-light)',
                        fontFamily: 'var(--font-sans)',
                      }}
                    >
                      <div
                        data-scrub="1"
                        data-dbar="1"
                        role="slider"
                        aria-label="Progression de la vidéo"
                        style={{
                          position: 'relative',
                          flex: '1',
                          height: '28px',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <div
                          className="lt-trk"
                          style={{
                            width: '100%',
                            borderRadius: '9999px',
                            background: 'color-mix(in srgb, var(--content-static-light) 28%, transparent)',
                          }}
                        >
                          <div
                            data-fill="1"
                            style={{
                              height: '100%',
                              width: '0%',
                              background: 'var(--content-static-light)',
                              transition: 'width .25s linear',
                            }}
                          />
                        </div>
                      </div>
                      <span
                        data-dtime="1"
                        style={{
                          flex: 'none',
                          minWidth: '84px',
                          textAlign: 'right',
                          fontSize: 'var(--text-xs-font-size)',
                          fontVariantNumeric: 'tabular-nums',
                          opacity: '.85',
                        }}
                      >
                        0:00 / {t(v.dp?.dur)}
                      </span>
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        zIndex: '52',
                        top: '652px',
                        left: 'calc(50% - 480px)',
                        width: '960px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        color: 'var(--content-static-light)',
                        fontFamily: 'var(--font-sans)',
                      }}
                    >
                      <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span
                          style={{
                            fontSize: 'var(--text-xs-font-size)',
                            lineHeight: 'var(--text-xs-line-height)',
                            fontWeight: '600',
                            letterSpacing: '.04em',
                            textTransform: 'uppercase',
                            opacity: '.75',
                          }}
                        >
                          {t(v.dp?.rub)}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'var(--text-lg-font-size)',
                            lineHeight: 'var(--text-lg-line-height)',
                            fontWeight: '500',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {t(v.dp?.title)}
                        </span>
                      </div>
                      <div
                        role="radiogroup"
                        aria-label="Format de la vidéo"
                        style={{
                          flex: 'none',
                          display: 'flex',
                          gap: '4px',
                          padding: '4px',
                          borderRadius: '9999px',
                          background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                        }}
                      >
                        {(v.fmtModes || []).map((fm7, i7) => (
                          <Fragment key={i7}>
                            <button
                              role="radio"
                              aria-checked={fm7?.on}
                              aria-disabled={fm7?.dis}
                              onClick={fm7?.go}
                              style={{
                                height: '34px',
                                padding: '0 14px',
                                border: '0',
                                borderRadius: '9999px',
                                background: `${s(fm7?.dbg)}`,
                                color: `${s(fm7?.dfg)}`,
                                opacity: `${s(fm7?.op)}`,
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-sm-font-size)',
                                fontWeight: '600',
                                cursor: `${s(fm7?.cur)}`,
                              }}
                            >
                              {t(fm7?.label)}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                      <span className="lt-lightbtn" style={{ flex: 'none', display: 'flex' }}>
                        <DS.Button variant="secondary" size="sm" onClick={v.dp?.readArt}>
                          Lire l’article
                        </DS.Button>
                      </span>
                      <button
                        aria-label="Partager"
                        style={{
                          width: '44px',
                          height: '44px',
                          border: '0',
                          borderRadius: '9999px',
                          background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                          color: 'var(--content-static-light)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <DS.Glyph name="Share" size="20" />
                      </button>
                      <button
                        aria-label="Regarder plus tard"
                        style={{
                          width: '44px',
                          height: '44px',
                          border: '0',
                          borderRadius: '9999px',
                          background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                          color: 'var(--content-static-light)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <DS.Glyph name="Save" size="20" />
                      </button>
                    </div>
                  </>
                ) : null}
                {v.dpOn ? (
                  <>
                    <div
                      className="lt-dpush"
                      role="alert"
                      aria-label="Notification du Temps"
                      style={{
                        position: 'absolute',
                        zIndex: '90',
                        top: '14px',
                        right: '14px',
                        width: '372px',
                        borderRadius: '16px',
                        background: 'var(--background-overlay-white)',
                        backdropFilter: 'blur(30px) saturate(160%)',
                        WebkitBackdropFilter: 'blur(30px) saturate(160%)',
                        boxShadow: 'var(--shadow-2xl)',
                        border: '1px solid var(--border-secondary-enable)',
                        color: 'var(--content-base-enable)',
                        fontFamily: 'var(--font-sans)',
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        onClick={v.dpClose}
                        aria-label="Fermer la notification"
                        className="lt-dpx"
                        style={{
                          position: 'absolute',
                          left: '6px',
                          top: '6px',
                          width: '22px',
                          height: '22px',
                          padding: '0',
                          border: '0',
                          borderRadius: '50%',
                          background: 'var(--background-base-enable)',
                          color: 'var(--content-secondary-enable)',
                          boxShadow: 'var(--shadow-sm, 0 1px 3px rgba(0,0,0,.2))',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <DS.Glyph name="Close" size="12" />
                      </button>
                      <div
                        onClick={v.pu?.watch}
                        style={{
                          display: 'flex',
                          gap: '12px',
                          alignItems: 'flex-start',
                          padding: '12px 14px',
                          cursor: 'pointer',
                        }}
                      >
                        <span
                          style={{
                            flex: 'none',
                            width: '36px',
                            height: '36px',
                            borderRadius: '9px',
                            background: 'var(--background-primary-enable)',
                            color: 'var(--content-static-light)',
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'var(--text-lg-font-size)',
                            fontWeight: '700',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          T
                        </span>
                        <span
                          style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '1px' }}
                        >
                          <span style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                            <span
                              style={{
                                flex: '1',
                                fontSize: 'var(--text-sm-font-size)',
                                lineHeight: 'var(--text-sm-line-height)',
                                fontWeight: '600',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {t(v.pu?.title)}
                            </span>
                            <span
                              style={{
                                flex: 'none',
                                fontSize: 'var(--text-xs-font-size)',
                                color: 'var(--content-secondary-enable)',
                              }}
                            >
                              maintenant
                            </span>
                          </span>
                          <span
                            style={{
                              fontSize: 'var(--text-xs-font-size)',
                              lineHeight: 'var(--text-xs-line-height)',
                              color: 'var(--content-secondary-enable)',
                            }}
                          >
                            letemps.ch
                          </span>
                          <span
                            style={{
                              fontSize: 'var(--text-sm-font-size)',
                              lineHeight: 'var(--text-sm-line-height)',
                              display: '-webkit-box',
                              WebkitLineClamp: '2',
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {t(v.pu?.body)}
                          </span>
                        </span>
                        <span
                          style={{
                            position: 'relative',
                            flex: 'none',
                            width: '56px',
                            height: '56px',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            background: 'var(--background-static-dark-raised)',
                          }}
                        >
                          <img
                            src={v.pu?.still}
                            alt=""
                            draggable="false"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              inset: '0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            <DS.Glyph name="Play" size="16" />
                          </span>
                        </span>
                      </div>
                      <div
                        className="lt-dpact"
                        style={{ display: 'flex', borderTop: '1px solid var(--border-secondary-enable)' }}
                      >
                        <button
                          onClick={v.pu?.watch}
                          style={{
                            flex: '1',
                            height: '38px',
                            border: '0',
                            borderRight: '1px solid var(--border-secondary-enable)',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'var(--text-sm-font-size)',
                            fontWeight: '600',
                            cursor: 'pointer',
                          }}
                        >
                          Regarder la vidéo
                        </button>
                        <button
                          onClick={v.pu?.read}
                          style={{
                            flex: '1',
                            height: '38px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'var(--text-sm-font-size)',
                            fontWeight: '500',
                            cursor: 'pointer',
                          }}
                        >
                          Lire l’article
                        </button>
                      </div>
                    </div>
                    <span
                      className="lt-dpnote"
                      style={{
                        position: 'absolute',
                        zIndex: '89',
                        top: '196px',
                        right: '14px',
                        width: '372px',
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'var(--text-xs-font-size)',
                        lineHeight: 'var(--text-xs-line-height)',
                        color: 'var(--content-secondary-enable)',
                        textAlign: 'right',
                      }}
                    >
                      Notification web (navigateur) : image fixe uniquement, 2 actions max. Un clic ouvre le lecteur
                      vidéo sur letemps.ch.
                    </span>
                  </>
                ) : null}
                {v.isHome ? (
                  <>
                    <div
                      style={{
                        position: 'relative',
                        flex: '1',
                        minHeight: '0',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <div
                        data-ownscroll="1"
                        ref={v.homeScRef}
                        onScroll={v.onHomeScroll}
                        onPointerDown={v.homeDown}
                        onPointerMove={v.homeMove}
                        onPointerUp={v.homeUp}
                        onPointerCancel={v.homeUp}
                        style={{
                          userSelect: 'none',
                          WebkitUserSelect: 'none',
                          WebkitTouchCallout: 'none',
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          overflowX: 'hidden',
                          overscrollBehavior: 'contain',
                          scrollbarWidth: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          paddingBottom: '96px',
                          background: 'var(--background-page-base)',
                        }}
                      >
                        {v.notDesk ? (
                          <>
                            <div
                              ref={v.navRef}
                              className="lt-apphdr"
                              style={{
                                position: 'sticky',
                                top: '0',
                                zIndex: '10',
                                transition: 'transform .25s ease',
                                background: 'var(--background-base-enable)',
                                paddingTop: `${s(v.topPad)}px`,
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  height: '56px',
                                  padding: '0 8px 0 16px',
                                  background: 'var(--background-base-enable)',
                                }}
                              >
                                <div style={{ flex: '1', display: 'flex', justifyContent: 'flex-start' }}>
                                  <img
                                    src="media/daa83a36bd4b2e064404085c2a28ae9b.svg"
                                    alt="Le Temps"
                                    style={{
                                      width: '136px',
                                      height: '20px',
                                      objectFit: 'contain',
                                      objectPosition: 'left center',
                                      display: 'block',
                                    }}
                                  />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                                  <button
                                    aria-label="Se connecter"
                                    style={{
                                      width: '44px',
                                      height: '44px',
                                      border: '0',
                                      background: 'transparent',
                                      borderRadius: '100px',
                                      cursor: 'pointer',
                                      color: 'var(--content-base-enable)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}
                                  >
                                    <DS.Glyph name="User" size="20" />
                                  </button>
                                  <DS.Button variant="premium" size="sm">
                                    S’abonner
                                  </DS.Button>
                                </div>
                              </div>
                              <DS.Tabs selected={v.zero} onSelect={v.tabSelect} />
                            </div>
                          </>
                        ) : null}
                        <div
                          ref={v.feedRef}
                          className="lt-feed"
                          style={{
                            position: 'relative',
                            zIndex: '0',
                            isolation: 'isolate',
                            background: 'var(--background-page-base)',
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                          }}
                        >
                          {v.deskHome ? (
                            <>
                              <div
                                className="lt-dh"
                                style={{
                                  width: '100%',
                                  maxWidth: '1040px',
                                  margin: '0 auto',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '48px',
                                }}
                              >
                                <div
                                  aria-label="Publicité"
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '6px',
                                    margin: '8px 0',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    Publicité
                                  </span>
                                  <div
                                    style={{
                                      width: '970px',
                                      maxWidth: '100%',
                                      height: '160px',
                                      background: 'var(--background-secondary-enable)',
                                    }}
                                  />
                                </div>
                                <section>
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: '230px minmax(0,1fr) 250px',
                                      gap: '20px 28px',
                                      alignItems: 'start',
                                    }}
                                  >
                                    <div style={{ gridColumn: '1 / 3', gridRow: '1' }}>
                                      <DS.Title label="À la une" linkLabel="Voir plus" showLink={v.no} />
                                    </div>
                                    <div style={{ gridColumn: '1', gridRow: '2' }}>
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                                        {(v.dh?.left || []).map((it8, i8) => (
                                          <Fragment key={i8}>
                                            <div
                                              style={{
                                                paddingBottom: '18px',
                                                borderBottom: '1px solid var(--border-secondary-enable)',
                                              }}
                                            >
                                              <div
                                                data-gif={it8?.key}
                                                role="link"
                                                tabIndex="0"
                                                onClick={it8?.read}
                                                aria-label={it8?.title}
                                                className=""
                                                style={{
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '8px',
                                                  cursor: 'pointer',
                                                  minWidth: '0',
                                                }}
                                              >
                                                {it8?.isVid ? (
                                                  <>
                                                    <div
                                                      className="lt-gifbox"
                                                      style={{
                                                        position: 'relative',
                                                        width: '100%',
                                                        aspectRatio: `${s(it8?.ar)}`,
                                                        overflow: 'hidden',
                                                        background: 'var(--background-static-dark-raised)',
                                                      }}
                                                    >
                                                      <div className={`lt-mont ${s(it8?.fx)}`}>
                                                        <img src={it8?.s1} alt="" draggable="false" className="lt-m1" />
                                                        <img src={it8?.s2} alt="" draggable="false" className="lt-m2" />
                                                        <img src={it8?.s3} alt="" draggable="false" className="lt-m3" />
                                                        <span className="lt-fxl" aria-hidden="true" />
                                                      </div>
                                                    </div>
                                                  </>
                                                ) : null}
                                                {it8?.isImg ? (
                                                  <>
                                                    <div
                                                      style={{
                                                        position: 'relative',
                                                        width: '100%',
                                                        aspectRatio: `${s(it8?.ar)}`,
                                                        overflow: 'hidden',
                                                        background: 'var(--background-secondary-enable)',
                                                      }}
                                                    >
                                                      <img
                                                        src={it8?.img}
                                                        alt=""
                                                        draggable="false"
                                                        style={{
                                                          position: 'absolute',
                                                          inset: '0',
                                                          width: '100%',
                                                          height: '100%',
                                                          objectFit: 'cover',
                                                        }}
                                                      />
                                                    </div>
                                                  </>
                                                ) : null}
                                                <h3
                                                  style={{
                                                    margin: '0',
                                                    fontFamily: 'var(--font-heading)',
                                                    fontWeight: '500',
                                                    fontSize: `${s(it8?.fs)}`,
                                                    lineHeight: '1.2',
                                                    color: 'var(--content-base-enable)',
                                                    textWrap: 'pretty',
                                                  }}
                                                >
                                                  {it8?.live ? (
                                                    <>
                                                      <span style={{ color: 'var(--content-primary-enable)' }}>
                                                        ● En direct –{' '}
                                                      </span>
                                                    </>
                                                  ) : null}
                                                  {t(it8?.title)}
                                                </h3>
                                                {it8?.hasChapo ? (
                                                  <>
                                                    <p
                                                      style={{
                                                        margin: '0',
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: 'var(--text-sm-font-size)',
                                                        lineHeight: 'var(--text-sm-line-height)',
                                                        color: 'var(--content-secondary-enable)',
                                                      }}
                                                    >
                                                      {t(it8?.chapo)}
                                                    </p>
                                                  </>
                                                ) : null}
                                                <span
                                                  style={{
                                                    fontFamily: 'var(--font-sans)',
                                                    fontSize: 'var(--text-xs-font-size)',
                                                    lineHeight: 'var(--text-xs-line-height)',
                                                    color: 'var(--content-tertiary-enable)',
                                                  }}
                                                >
                                                  {t(it8?.meta)}
                                                </span>
                                              </div>
                                            </div>
                                          </Fragment>
                                        ))}
                                      </div>
                                    </div>
                                    <div
                                      style={{
                                        gridColumn: '2',
                                        gridRow: '2',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '22px',
                                      }}
                                    >
                                      {(v.dh?.lead || []).map((it9, i9) => (
                                        <Fragment key={i9}>
                                          <div
                                            data-gif={it9?.key}
                                            role="link"
                                            tabIndex="0"
                                            onClick={it9?.read}
                                            aria-label={it9?.title}
                                            className=""
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '8px',
                                              cursor: 'pointer',
                                              minWidth: '0',
                                            }}
                                          >
                                            {it9?.isVid ? (
                                              <>
                                                <div
                                                  className="lt-gifbox"
                                                  style={{
                                                    position: 'relative',
                                                    width: '100%',
                                                    aspectRatio: `${s(it9?.ar)}`,
                                                    overflow: 'hidden',
                                                    background: 'var(--background-static-dark-raised)',
                                                  }}
                                                >
                                                  <div className={`lt-mont ${s(it9?.fx)}`}>
                                                    <img src={it9?.s1} alt="" draggable="false" className="lt-m1" />
                                                    <img src={it9?.s2} alt="" draggable="false" className="lt-m2" />
                                                    <img src={it9?.s3} alt="" draggable="false" className="lt-m3" />
                                                    <span className="lt-fxl" aria-hidden="true" />
                                                  </div>
                                                </div>
                                              </>
                                            ) : null}
                                            {it9?.isImg ? (
                                              <>
                                                <div
                                                  style={{
                                                    position: 'relative',
                                                    width: '100%',
                                                    aspectRatio: `${s(it9?.ar)}`,
                                                    overflow: 'hidden',
                                                    background: 'var(--background-secondary-enable)',
                                                  }}
                                                >
                                                  <img
                                                    src={it9?.img}
                                                    alt=""
                                                    draggable="false"
                                                    style={{
                                                      position: 'absolute',
                                                      inset: '0',
                                                      width: '100%',
                                                      height: '100%',
                                                      objectFit: 'cover',
                                                    }}
                                                  />
                                                </div>
                                              </>
                                            ) : null}
                                            <h3
                                              style={{
                                                margin: '0',
                                                fontFamily: 'var(--font-heading)',
                                                fontWeight: '500',
                                                fontSize: `${s(it9?.fs)}`,
                                                lineHeight: '1.2',
                                                color: 'var(--content-base-enable)',
                                                textWrap: 'pretty',
                                              }}
                                            >
                                              {it9?.live ? (
                                                <>
                                                  <span style={{ color: 'var(--content-primary-enable)' }}>
                                                    ● En direct –{' '}
                                                  </span>
                                                </>
                                              ) : null}
                                              {t(it9?.title)}
                                            </h3>
                                            {it9?.hasChapo ? (
                                              <>
                                                <p
                                                  style={{
                                                    margin: '0',
                                                    fontFamily: 'var(--font-sans)',
                                                    fontSize: 'var(--text-sm-font-size)',
                                                    lineHeight: 'var(--text-sm-line-height)',
                                                    color: 'var(--content-secondary-enable)',
                                                  }}
                                                >
                                                  {t(it9?.chapo)}
                                                </p>
                                              </>
                                            ) : null}
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: 'var(--text-xs-font-size)',
                                                lineHeight: 'var(--text-xs-line-height)',
                                                color: 'var(--content-tertiary-enable)',
                                              }}
                                            >
                                              {t(it9?.meta)}
                                            </span>
                                          </div>
                                        </Fragment>
                                      ))}
                                      <div
                                        style={{
                                          display: 'grid',
                                          gridTemplateColumns: '1fr 1fr',
                                          gap: '16px',
                                          paddingBottom: '18px',
                                          borderBottom: '1px solid var(--border-secondary-enable)',
                                        }}
                                      >
                                        {(v.dh?.related || []).map((it10, i10) => (
                                          <Fragment key={i10}>
                                            <div
                                              data-gif={it10?.key}
                                              role="link"
                                              tabIndex="0"
                                              onClick={it10?.read}
                                              aria-label={it10?.title}
                                              className=""
                                              style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '8px',
                                                cursor: 'pointer',
                                                minWidth: '0',
                                              }}
                                            >
                                              {it10?.isVid ? (
                                                <>
                                                  <div
                                                    className="lt-gifbox"
                                                    style={{
                                                      position: 'relative',
                                                      width: '100%',
                                                      aspectRatio: `${s(it10?.ar)}`,
                                                      overflow: 'hidden',
                                                      background: 'var(--background-static-dark-raised)',
                                                    }}
                                                  >
                                                    <div className={`lt-mont ${s(it10?.fx)}`}>
                                                      <img src={it10?.s1} alt="" draggable="false" className="lt-m1" />
                                                      <img src={it10?.s2} alt="" draggable="false" className="lt-m2" />
                                                      <img src={it10?.s3} alt="" draggable="false" className="lt-m3" />
                                                      <span className="lt-fxl" aria-hidden="true" />
                                                    </div>
                                                  </div>
                                                </>
                                              ) : null}
                                              {it10?.isImg ? (
                                                <>
                                                  <div
                                                    style={{
                                                      position: 'relative',
                                                      width: '100%',
                                                      aspectRatio: `${s(it10?.ar)}`,
                                                      overflow: 'hidden',
                                                      background: 'var(--background-secondary-enable)',
                                                    }}
                                                  >
                                                    <img
                                                      src={it10?.img}
                                                      alt=""
                                                      draggable="false"
                                                      style={{
                                                        position: 'absolute',
                                                        inset: '0',
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                      }}
                                                    />
                                                  </div>
                                                </>
                                              ) : null}
                                              <h3
                                                style={{
                                                  margin: '0',
                                                  fontFamily: 'var(--font-heading)',
                                                  fontWeight: '500',
                                                  fontSize: `${s(it10?.fs)}`,
                                                  lineHeight: '1.2',
                                                  color: 'var(--content-base-enable)',
                                                  textWrap: 'pretty',
                                                }}
                                              >
                                                {it10?.live ? (
                                                  <>
                                                    <span style={{ color: 'var(--content-primary-enable)' }}>
                                                      ● En direct –{' '}
                                                    </span>
                                                  </>
                                                ) : null}
                                                {t(it10?.title)}
                                              </h3>
                                              {it10?.hasChapo ? (
                                                <>
                                                  <p
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-sm-font-size)',
                                                      lineHeight: 'var(--text-sm-line-height)',
                                                      color: 'var(--content-secondary-enable)',
                                                    }}
                                                  >
                                                    {t(it10?.chapo)}
                                                  </p>
                                                </>
                                              ) : null}
                                              <span
                                                style={{
                                                  fontFamily: 'var(--font-sans)',
                                                  fontSize: 'var(--text-xs-font-size)',
                                                  lineHeight: 'var(--text-xs-line-height)',
                                                  color: 'var(--content-tertiary-enable)',
                                                }}
                                              >
                                                {t(it10?.meta)}
                                              </span>
                                            </div>
                                          </Fragment>
                                        ))}
                                      </div>
                                      <div
                                        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px 16px' }}
                                      >
                                        {(v.dh?.grid || []).map((it11, i11) => (
                                          <Fragment key={i11}>
                                            <div
                                              data-gif={it11?.key}
                                              role="link"
                                              tabIndex="0"
                                              onClick={it11?.read}
                                              aria-label={it11?.title}
                                              className=""
                                              style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '8px',
                                                cursor: 'pointer',
                                                minWidth: '0',
                                              }}
                                            >
                                              {it11?.isVid ? (
                                                <>
                                                  <div
                                                    className="lt-gifbox"
                                                    style={{
                                                      position: 'relative',
                                                      width: '100%',
                                                      aspectRatio: `${s(it11?.ar)}`,
                                                      overflow: 'hidden',
                                                      background: 'var(--background-static-dark-raised)',
                                                    }}
                                                  >
                                                    <div className={`lt-mont ${s(it11?.fx)}`}>
                                                      <img src={it11?.s1} alt="" draggable="false" className="lt-m1" />
                                                      <img src={it11?.s2} alt="" draggable="false" className="lt-m2" />
                                                      <img src={it11?.s3} alt="" draggable="false" className="lt-m3" />
                                                      <span className="lt-fxl" aria-hidden="true" />
                                                    </div>
                                                  </div>
                                                </>
                                              ) : null}
                                              {it11?.isImg ? (
                                                <>
                                                  <div
                                                    style={{
                                                      position: 'relative',
                                                      width: '100%',
                                                      aspectRatio: `${s(it11?.ar)}`,
                                                      overflow: 'hidden',
                                                      background: 'var(--background-secondary-enable)',
                                                    }}
                                                  >
                                                    <img
                                                      src={it11?.img}
                                                      alt=""
                                                      draggable="false"
                                                      style={{
                                                        position: 'absolute',
                                                        inset: '0',
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                      }}
                                                    />
                                                  </div>
                                                </>
                                              ) : null}
                                              <h3
                                                style={{
                                                  margin: '0',
                                                  fontFamily: 'var(--font-heading)',
                                                  fontWeight: '500',
                                                  fontSize: `${s(it11?.fs)}`,
                                                  lineHeight: '1.2',
                                                  color: 'var(--content-base-enable)',
                                                  textWrap: 'pretty',
                                                }}
                                              >
                                                {it11?.live ? (
                                                  <>
                                                    <span style={{ color: 'var(--content-primary-enable)' }}>
                                                      ● En direct –{' '}
                                                    </span>
                                                  </>
                                                ) : null}
                                                {t(it11?.title)}
                                              </h3>
                                              {it11?.hasChapo ? (
                                                <>
                                                  <p
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-sm-font-size)',
                                                      lineHeight: 'var(--text-sm-line-height)',
                                                      color: 'var(--content-secondary-enable)',
                                                    }}
                                                  >
                                                    {t(it11?.chapo)}
                                                  </p>
                                                </>
                                              ) : null}
                                              <span
                                                style={{
                                                  fontFamily: 'var(--font-sans)',
                                                  fontSize: 'var(--text-xs-font-size)',
                                                  lineHeight: 'var(--text-xs-line-height)',
                                                  color: 'var(--content-tertiary-enable)',
                                                }}
                                              >
                                                {t(it11?.meta)}
                                              </span>
                                            </div>
                                          </Fragment>
                                        ))}
                                      </div>
                                    </div>
                                    <div
                                      style={{
                                        gridColumn: '3',
                                        gridRow: '1 / span 2',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '28px',
                                      }}
                                    >
                                      <div>
                                        <div style={{ marginBottom: '20px' }}>
                                          <DS.Title label="Le briefing" linkLabel="Voir plus" showLink={v.no} />
                                        </div>
                                        <div
                                          role="link"
                                          tabIndex="0"
                                          onClick={v.openRevue}
                                          aria-label={`Ouvrir ${s(v.rev?.name)}`}
                                          style={{
                                            display: 'flex',
                                            gap: '12px',
                                            alignItems: 'flex-start',
                                            width: '100%',
                                            padding: '12px',
                                            borderRadius: '8px',
                                            background: 'var(--background-secondary-enable)',
                                            color: 'var(--content-base-enable)',
                                            fontFamily: 'var(--font-sans)',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          <div
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontSize: 'var(--text-xs-font-size)',
                                                lineHeight: 'var(--text-xs-line-height)',
                                                fontWeight: '600',
                                                letterSpacing: '.04em',
                                                color: 'var(--content-primary-enable)',
                                              }}
                                            >
                                              BRIEFING
                                            </span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-heading)',
                                                fontSize: 'var(--text-heading-4-font-size)',
                                                lineHeight: 'var(--text-heading-4-line-height)',
                                                fontWeight: '500',
                                              }}
                                            >
                                              {t(v.rev?.name)}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: 'var(--text-sm-font-size)',
                                                lineHeight: 'var(--text-sm-line-height)',
                                                color: 'var(--content-secondary-enable)',
                                              }}
                                            >
                                              {t(v.rev?.homeSub)}
                                            </span>
                                          </div>
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              flex: 'none',
                                              width: '122px',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(v.rev?.cover?.fx)}`}>
                                              <img src={v.rev?.cover?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={v.rev?.cover?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={v.rev?.cover?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                            <button
                                              type="button"
                                              className="lt-vtag lt-vplay lt-sm"
                                              aria-label="Lire la vidéo"
                                            >
                                              <svg
                                                className="lt-ic-play"
                                                width="8"
                                                height="10"
                                                viewBox="0 0 8 10"
                                                fill="currentColor"
                                                aria-hidden="true"
                                              >
                                                <path d="M0 0l8 5-8 5z" />
                                              </svg>
                                              <svg
                                                className="lt-ic-pause"
                                                width="8"
                                                height="10"
                                                viewBox="0 0 8 10"
                                                fill="currentColor"
                                                aria-hidden="true"
                                              >
                                                <path d="M0 0h3v10H0zM5 0h3v10H5z" />
                                              </svg>
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                      <DS.Section variant="opinions" label="Opinions et chroniques" mobile={v.yes} />
                                    </div>
                                  </div>
                                </section>
                                <section
                                  data-home-vids="1"
                                  style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}
                                >
                                  <DS.Title label="Vidéos" linkLabel="Voir plus" showLink={v.yes} />
                                  <div
                                    onScroll={v.hvOnScroll}
                                    onPointerDown={v.hvDown}
                                    onPointerMove={v.hvMove}
                                    onPointerUp={v.hvUp}
                                    onPointerCancel={v.hvUp}
                                    style={{
                                      margin: '0 -16px',
                                      padding: '0 16px',
                                      display: 'flex',
                                      gap: '10px',
                                      overflowX: 'auto',
                                      scrollSnapType: 'x mandatory',
                                      cursor: 'grab',
                                      touchAction: 'pan-x pan-y',
                                      overscrollBehaviorX: 'contain',
                                      scrollPadding: '0 16px',
                                      scrollbarWidth: 'none',
                                    }}
                                  >
                                    {(v.homeVids || []).map((hv12, i12) => (
                                      <Fragment key={i12}>
                                        <div
                                          role="link"
                                          tabIndex="0"
                                          aria-label={hv12?.aria}
                                          style={{
                                            flex: '0 0 calc(100% - 28px)',
                                            scrollSnapAlign: 'start',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          <div
                                            data-hvmedia="1"
                                            style={{
                                              position: 'relative',
                                              width: '100%',
                                              aspectRatio: '4 / 5',
                                              overflow: 'hidden',
                                              borderRadius: '4px',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <img
                                              src={hv12?.poster}
                                              alt=""
                                              draggable="false"
                                              style={{
                                                position: 'absolute',
                                                inset: '0',
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                              }}
                                            />
                                            {hv12?.hasClip ? (
                                              <>
                                                <video
                                                  data-hv={hv12?.i}
                                                  src={hv12?.clip}
                                                  muted
                                                  loop
                                                  playsInline
                                                  preload="metadata"
                                                  style={{
                                                    position: 'absolute',
                                                    inset: '0',
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    pointerEvents: 'none',
                                                  }}
                                                />
                                              </>
                                            ) : null}
                                            <div
                                              aria-hidden="true"
                                              style={{
                                                position: 'absolute',
                                                inset: '0',
                                                background:
                                                  'linear-gradient(180deg, transparent 40%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                                pointerEvents: 'none',
                                              }}
                                            />
                                            {hv12?.bigPlay ? (
                                              <>
                                                <span
                                                  aria-hidden="true"
                                                  style={{
                                                    position: 'absolute',
                                                    zIndex: '2',
                                                    left: '50%',
                                                    top: '42%',
                                                    transform: 'translate(-50%, -50%)',
                                                    height: '52px',
                                                    padding: '0 20px 0 14px',
                                                    borderRadius: '9999px',
                                                    background:
                                                      'color-mix(in srgb, var(--background-static-dark) 72%, transparent)',
                                                    backdropFilter: 'blur(8px)',
                                                    WebkitBackdropFilter: 'blur(8px)',
                                                    color: 'var(--content-static-light)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    fontFamily: 'var(--font-sans)',
                                                    fontSize: 'var(--text-md-font-size)',
                                                    fontWeight: '500',
                                                    pointerEvents: 'none',
                                                  }}
                                                >
                                                  <DS.Glyph name="Play" size="24" />
                                                  {t(hv12?.dur)}
                                                </span>
                                              </>
                                            ) : null}
                                            {hv12?.smallDur ? (
                                              <>
                                                <span
                                                  style={{
                                                    position: 'absolute',
                                                    left: '10px',
                                                    top: '10px',
                                                    height: '24px',
                                                    padding: '0 8px 0 4px',
                                                    borderRadius: '9999px',
                                                    background: 'var(--background-scrim)',
                                                    color: 'var(--content-static-light)',
                                                    fontSize: 'var(--text-xs-font-size)',
                                                    fontWeight: '600',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '2px',
                                                  }}
                                                >
                                                  <DS.Glyph name="Play" size="16" />
                                                  {t(hv12?.dur)}
                                                </span>
                                              </>
                                            ) : null}
                                            <div
                                              style={{
                                                position: 'absolute',
                                                left: '14px',
                                                right: '14px',
                                                bottom: '22px',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '8px',
                                                color: 'var(--content-static-light)',
                                                pointerEvents: 'none',
                                              }}
                                            >
                                              {hv12?.subOn ? (
                                                <>
                                                  <span
                                                    style={{
                                                      alignSelf: 'center',
                                                      textAlign: 'center',
                                                      padding: '3px 8px',
                                                      borderRadius: '4px',
                                                      background: 'var(--background-scrim)',
                                                      fontSize: 'var(--text-sm-font-size)',
                                                      lineHeight: 'var(--text-sm-line-height)',
                                                      fontWeight: '500',
                                                    }}
                                                  >
                                                    {t(hv12?.sub)}
                                                  </span>
                                                </>
                                              ) : null}
                                              {hv12?.showTitle ? (
                                                <>
                                                  <span
                                                    style={{
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      fontWeight: '600',
                                                      letterSpacing: '.04em',
                                                      textTransform: 'uppercase',
                                                    }}
                                                  >
                                                    Vidéo · {t(hv12?.rub)}
                                                  </span>
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-heading)',
                                                      fontSize: 'var(--text-lg-font-size)',
                                                      lineHeight: 'var(--text-lg-line-height)',
                                                      fontWeight: '500',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {t(hv12?.title)}
                                                  </span>
                                                </>
                                              ) : null}
                                            </div>
                                            <button
                                              type="button"
                                              data-hvmute="1"
                                              aria-label="Activer le son"
                                              style={{
                                                position: 'absolute',
                                                zIndex: '3',
                                                right: '6px',
                                                top: '6px',
                                                width: '44px',
                                                height: '44px',
                                                padding: '0',
                                                border: '0',
                                                borderRadius: '9999px',
                                                background: 'transparent',
                                                color: 'var(--content-static-light)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer',
                                                pointerEvents: 'auto',
                                              }}
                                            >
                                              <span
                                                style={{
                                                  width: '32px',
                                                  height: '32px',
                                                  borderRadius: '9999px',
                                                  background: 'var(--background-scrim)',
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                }}
                                              >
                                                <span className="hvm-off" style={{ display: 'flex' }}>
                                                  <DS.Glyph name="Mute" size="18" />
                                                </span>
                                                <span className="hvm-on" style={{ display: 'flex' }}>
                                                  <DS.Glyph name="Volume" size="18" />
                                                </span>
                                              </span>
                                            </button>
                                            <div
                                              data-hvprog="1"
                                              data-scrub="1"
                                              role="slider"
                                              aria-label="Progression de la vidéo"
                                              style={{
                                                position: 'absolute',
                                                zIndex: '4',
                                                left: '0',
                                                right: '0',
                                                bottom: '0',
                                                height: '32px',
                                                display: 'flex',
                                                alignItems: 'flex-end',
                                                opacity: '0',
                                                transition: 'opacity .2s',
                                                pointerEvents: 'auto',
                                              }}
                                            >
                                              <div
                                                className="lt-trk"
                                                style={{
                                                  width: '100%',
                                                  background:
                                                    'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                                }}
                                              >
                                                <div
                                                  data-fill="1"
                                                  style={{
                                                    height: '100%',
                                                    width: '0%',
                                                    background: 'var(--content-static-light)',
                                                    transition: 'width .4s linear',
                                                  }}
                                                />
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </Fragment>
                                    ))}
                                  </div>
                                  <div
                                    aria-hidden="true"
                                    style={{
                                      position: 'relative',
                                      height: '4px',
                                      margin: '0 auto',
                                      width: '120px',
                                      borderRadius: '9999px',
                                      background: 'var(--border-secondary-enable)',
                                      overflow: 'hidden',
                                    }}
                                  >
                                    <div
                                      data-hvthumb="1"
                                      style={{
                                        position: 'absolute',
                                        top: '0',
                                        bottom: '0',
                                        left: `${s(v.hvBar?.left)}`,
                                        width: `${s(v.hvBar?.width)}`,
                                        borderRadius: '9999px',
                                        background: 'var(--content-base-enable)',
                                        transition: 'left .12s linear',
                                      }}
                                    />
                                  </div>
                                  <span
                                    style={{
                                      alignSelf: 'center',
                                      marginTop: '-8px',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                    data-hvlabel="1"
                                  >
                                    {t(v.hvBar?.label)}
                                  </span>
                                </section>
                                <section
                                  style={{
                                    padding: '20px',
                                    background: 'var(--background-base-enable)',
                                    boxShadow: 'var(--shadow-sm, 0 1px 3px rgba(0,0,0,.08))',
                                  }}
                                >
                                  <div style={{ marginBottom: '20px' }}>
                                    <DS.Title label="Le choix de la rédaction" linkLabel="Voir plus" showLink={v.no} />
                                  </div>
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(4, minmax(0,1fr))',
                                      gap: '20px',
                                    }}
                                  >
                                    {(v.dh?.choix || []).map((it13, i13) => (
                                      <Fragment key={i13}>
                                        <div
                                          data-gif={it13?.key}
                                          role="link"
                                          tabIndex="0"
                                          onClick={it13?.read}
                                          aria-label={it13?.title}
                                          className=""
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '8px',
                                            cursor: 'pointer',
                                            minWidth: '0',
                                          }}
                                        >
                                          {it13?.isVid ? (
                                            <>
                                              <div
                                                className="lt-gifbox"
                                                style={{
                                                  position: 'relative',
                                                  width: '100%',
                                                  aspectRatio: `${s(it13?.ar)}`,
                                                  overflow: 'hidden',
                                                  background: 'var(--background-static-dark-raised)',
                                                }}
                                              >
                                                <div className={`lt-mont ${s(it13?.fx)}`}>
                                                  <img src={it13?.s1} alt="" draggable="false" className="lt-m1" />
                                                  <img src={it13?.s2} alt="" draggable="false" className="lt-m2" />
                                                  <img src={it13?.s3} alt="" draggable="false" className="lt-m3" />
                                                  <span className="lt-fxl" aria-hidden="true" />
                                                </div>
                                              </div>
                                            </>
                                          ) : null}
                                          {it13?.isImg ? (
                                            <>
                                              <div
                                                style={{
                                                  position: 'relative',
                                                  width: '100%',
                                                  aspectRatio: `${s(it13?.ar)}`,
                                                  overflow: 'hidden',
                                                  background: 'var(--background-secondary-enable)',
                                                }}
                                              >
                                                <img
                                                  src={it13?.img}
                                                  alt=""
                                                  draggable="false"
                                                  style={{
                                                    position: 'absolute',
                                                    inset: '0',
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                  }}
                                                />
                                              </div>
                                            </>
                                          ) : null}
                                          <h3
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-heading)',
                                              fontWeight: '500',
                                              fontSize: `${s(it13?.fs)}`,
                                              lineHeight: '1.2',
                                              color: 'var(--content-base-enable)',
                                              textWrap: 'pretty',
                                            }}
                                          >
                                            {it13?.live ? (
                                              <>
                                                <span style={{ color: 'var(--content-primary-enable)' }}>
                                                  ● En direct –{' '}
                                                </span>
                                              </>
                                            ) : null}
                                            {t(it13?.title)}
                                          </h3>
                                          {it13?.hasChapo ? (
                                            <>
                                              <p
                                                style={{
                                                  margin: '0',
                                                  fontFamily: 'var(--font-sans)',
                                                  fontSize: 'var(--text-sm-font-size)',
                                                  lineHeight: 'var(--text-sm-line-height)',
                                                  color: 'var(--content-secondary-enable)',
                                                }}
                                              >
                                                {t(it13?.chapo)}
                                              </p>
                                            </>
                                          ) : null}
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              lineHeight: 'var(--text-xs-line-height)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            {t(it13?.meta)}
                                          </span>
                                        </div>
                                      </Fragment>
                                    ))}
                                  </div>
                                </section>
                                {(v.dh?.secs || []).map((sx14, i14) => (
                                  <Fragment key={i14}>
                                    <section>
                                      <div style={{ marginBottom: '20px' }}>
                                        <DS.Title label={sx14?.name} linkLabel="Voir plus" showLink={v.yes} />
                                      </div>
                                      {sx14?.wide ? (
                                        <>
                                          <div
                                            style={{
                                              display: 'grid',
                                              gridTemplateColumns: 'minmax(0,3fr) minmax(0,1fr)',
                                              gap: '20px',
                                              alignItems: 'start',
                                            }}
                                          >
                                            {(sx14?.big || []).map((it15, i15) => (
                                              <Fragment key={i15}>
                                                <div
                                                  data-gif={it15?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it15?.read}
                                                  aria-label={it15?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it15?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it15?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it15?.fx)}`}>
                                                          <img
                                                            src={it15?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it15?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it15?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it15?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it15?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it15?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it15?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it15?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it15?.title)}
                                                  </h3>
                                                  {it15?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it15?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it15?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                                              {(sx14?.side || []).map((it16, i16) => (
                                                <Fragment key={i16}>
                                                  <div
                                                    data-gif={it16?.key}
                                                    role="link"
                                                    tabIndex="0"
                                                    onClick={it16?.read}
                                                    aria-label={it16?.title}
                                                    className=""
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '8px',
                                                      cursor: 'pointer',
                                                      minWidth: '0',
                                                    }}
                                                  >
                                                    {it16?.isVid ? (
                                                      <>
                                                        <div
                                                          className="lt-gifbox"
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it16?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-static-dark-raised)',
                                                          }}
                                                        >
                                                          <div className={`lt-mont ${s(it16?.fx)}`}>
                                                            <img
                                                              src={it16?.s1}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m1"
                                                            />
                                                            <img
                                                              src={it16?.s2}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m2"
                                                            />
                                                            <img
                                                              src={it16?.s3}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m3"
                                                            />
                                                            <span className="lt-fxl" aria-hidden="true" />
                                                          </div>
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    {it16?.isImg ? (
                                                      <>
                                                        <div
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it16?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-secondary-enable)',
                                                          }}
                                                        >
                                                          <img
                                                            src={it16?.img}
                                                            alt=""
                                                            draggable="false"
                                                            style={{
                                                              position: 'absolute',
                                                              inset: '0',
                                                              width: '100%',
                                                              height: '100%',
                                                              objectFit: 'cover',
                                                            }}
                                                          />
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    <h3
                                                      style={{
                                                        margin: '0',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: '500',
                                                        fontSize: `${s(it16?.fs)}`,
                                                        lineHeight: '1.2',
                                                        color: 'var(--content-base-enable)',
                                                        textWrap: 'pretty',
                                                      }}
                                                    >
                                                      {it16?.live ? (
                                                        <>
                                                          <span style={{ color: 'var(--content-primary-enable)' }}>
                                                            ● En direct –{' '}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      {t(it16?.title)}
                                                    </h3>
                                                    {it16?.hasChapo ? (
                                                      <>
                                                        <p
                                                          style={{
                                                            margin: '0',
                                                            fontFamily: 'var(--font-sans)',
                                                            fontSize: 'var(--text-sm-font-size)',
                                                            lineHeight: 'var(--text-sm-line-height)',
                                                            color: 'var(--content-secondary-enable)',
                                                          }}
                                                        >
                                                          {t(it16?.chapo)}
                                                        </p>
                                                      </>
                                                    ) : null}
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: 'var(--text-xs-font-size)',
                                                        lineHeight: 'var(--text-xs-line-height)',
                                                        color: 'var(--content-tertiary-enable)',
                                                      }}
                                                    >
                                                      {t(it16?.meta)}
                                                    </span>
                                                  </div>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </div>
                                        </>
                                      ) : null}
                                      {sx14?.half ? (
                                        <>
                                          <div
                                            style={{
                                              display: 'grid',
                                              gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr) minmax(0,1fr)',
                                              gap: '20px',
                                              alignItems: 'start',
                                            }}
                                          >
                                            {(sx14?.big || []).map((it17, i17) => (
                                              <Fragment key={i17}>
                                                <div
                                                  data-gif={it17?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it17?.read}
                                                  aria-label={it17?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it17?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it17?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it17?.fx)}`}>
                                                          <img
                                                            src={it17?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it17?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it17?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it17?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it17?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it17?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it17?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it17?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it17?.title)}
                                                  </h3>
                                                  {it17?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it17?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it17?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                            {(sx14?.cols || []).map((col18, i18) => (
                                              <Fragment key={i18}>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                                  {(col18?.items || []).map((it19, i19) => (
                                                    <Fragment key={i19}>
                                                      <div
                                                        style={{
                                                          paddingBottom: '14px',
                                                          borderBottom: '1px solid var(--border-secondary-enable)',
                                                        }}
                                                      >
                                                        <div
                                                          data-gif={it19?.key}
                                                          role="link"
                                                          tabIndex="0"
                                                          onClick={it19?.read}
                                                          aria-label={it19?.title}
                                                          className=""
                                                          style={{
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            gap: '8px',
                                                            cursor: 'pointer',
                                                            minWidth: '0',
                                                          }}
                                                        >
                                                          {it19?.isVid ? (
                                                            <>
                                                              <div
                                                                className="lt-gifbox"
                                                                style={{
                                                                  position: 'relative',
                                                                  width: '100%',
                                                                  aspectRatio: `${s(it19?.ar)}`,
                                                                  overflow: 'hidden',
                                                                  background: 'var(--background-static-dark-raised)',
                                                                }}
                                                              >
                                                                <div className={`lt-mont ${s(it19?.fx)}`}>
                                                                  <img
                                                                    src={it19?.s1}
                                                                    alt=""
                                                                    draggable="false"
                                                                    className="lt-m1"
                                                                  />
                                                                  <img
                                                                    src={it19?.s2}
                                                                    alt=""
                                                                    draggable="false"
                                                                    className="lt-m2"
                                                                  />
                                                                  <img
                                                                    src={it19?.s3}
                                                                    alt=""
                                                                    draggable="false"
                                                                    className="lt-m3"
                                                                  />
                                                                  <span className="lt-fxl" aria-hidden="true" />
                                                                </div>
                                                              </div>
                                                            </>
                                                          ) : null}
                                                          {it19?.isImg ? (
                                                            <>
                                                              <div
                                                                style={{
                                                                  position: 'relative',
                                                                  width: '100%',
                                                                  aspectRatio: `${s(it19?.ar)}`,
                                                                  overflow: 'hidden',
                                                                  background: 'var(--background-secondary-enable)',
                                                                }}
                                                              >
                                                                <img
                                                                  src={it19?.img}
                                                                  alt=""
                                                                  draggable="false"
                                                                  style={{
                                                                    position: 'absolute',
                                                                    inset: '0',
                                                                    width: '100%',
                                                                    height: '100%',
                                                                    objectFit: 'cover',
                                                                  }}
                                                                />
                                                              </div>
                                                            </>
                                                          ) : null}
                                                          <h3
                                                            style={{
                                                              margin: '0',
                                                              fontFamily: 'var(--font-heading)',
                                                              fontWeight: '500',
                                                              fontSize: `${s(it19?.fs)}`,
                                                              lineHeight: '1.2',
                                                              color: 'var(--content-base-enable)',
                                                              textWrap: 'pretty',
                                                            }}
                                                          >
                                                            {it19?.live ? (
                                                              <>
                                                                <span
                                                                  style={{ color: 'var(--content-primary-enable)' }}
                                                                >
                                                                  ● En direct –{' '}
                                                                </span>
                                                              </>
                                                            ) : null}
                                                            {t(it19?.title)}
                                                          </h3>
                                                          {it19?.hasChapo ? (
                                                            <>
                                                              <p
                                                                style={{
                                                                  margin: '0',
                                                                  fontFamily: 'var(--font-sans)',
                                                                  fontSize: 'var(--text-sm-font-size)',
                                                                  lineHeight: 'var(--text-sm-line-height)',
                                                                  color: 'var(--content-secondary-enable)',
                                                                }}
                                                              >
                                                                {t(it19?.chapo)}
                                                              </p>
                                                            </>
                                                          ) : null}
                                                          <span
                                                            style={{
                                                              fontFamily: 'var(--font-sans)',
                                                              fontSize: 'var(--text-xs-font-size)',
                                                              lineHeight: 'var(--text-xs-line-height)',
                                                              color: 'var(--content-tertiary-enable)',
                                                            }}
                                                          >
                                                            {t(it19?.meta)}
                                                          </span>
                                                        </div>
                                                      </div>
                                                    </Fragment>
                                                  ))}
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}
                                    </section>
                                    {sx14?.afterPlusLus ? (
                                      <>
                                        <section>
                                          <div style={{ marginBottom: '20px' }}>
                                            <DS.Title
                                              label="Articles les plus lus"
                                              linkLabel="Voir plus"
                                              showLink={v.no}
                                            />
                                          </div>
                                          <div
                                            style={{
                                              display: 'grid',
                                              gridTemplateColumns: '1fr 1fr',
                                              gridAutoFlow: 'column',
                                              gridTemplateRows: 'repeat(4, auto)',
                                              gap: '14px 40px',
                                            }}
                                          >
                                            {(v.dh?.plus || []).map((pl20, i20) => (
                                              <Fragment key={i20}>
                                                <div
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={pl20?.read}
                                                  style={{
                                                    display: 'flex',
                                                    gap: '14px',
                                                    alignItems: 'flex-start',
                                                    cursor: 'pointer',
                                                  }}
                                                >
                                                  <span
                                                    style={{
                                                      flex: 'none',
                                                      width: '26px',
                                                      paddingBottom: '2px',
                                                      borderBottom: '2px solid var(--border-premium-enable)',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontSize: 'var(--text-3xl-font-size)',
                                                      lineHeight: '1',
                                                      color: 'var(--content-base-enable)',
                                                      textAlign: 'center',
                                                    }}
                                                  >
                                                    {t(pl20?.n)}
                                                  </span>
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-heading)',
                                                      fontSize: 'var(--text-md-font-size)',
                                                      lineHeight: '1.25',
                                                      color: 'var(--content-base-enable)',
                                                    }}
                                                  >
                                                    {t(pl20?.title)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </section>
                                      </>
                                    ) : null}
                                    {sx14?.afterChap ? (
                                      <>
                                        <DS.Section variant="chappatte" mobile={v.mob} />
                                        <div
                                          aria-label="Publicité"
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '6px',
                                            margin: '8px 0',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            Publicité
                                          </span>
                                          <div
                                            style={{
                                              width: '970px',
                                              maxWidth: '100%',
                                              height: '160px',
                                              background: 'var(--background-secondary-enable)',
                                            }}
                                          />
                                        </div>
                                      </>
                                    ) : null}
                                  </Fragment>
                                ))}
                              </div>
                            </>
                          ) : null}
                          {v.notDeskHome ? (
                            <>
                              <div
                                role="link"
                                tabIndex="0"
                                onClick={v.openRevue}
                                aria-label={`Ouvrir ${s(v.rev?.name)}`}
                                style={{
                                  display: 'flex',
                                  gap: '12px',
                                  alignItems: 'flex-start',
                                  width: '100%',
                                  padding: '12px',
                                  borderRadius: '8px',
                                  background: 'var(--background-secondary-enable)',
                                  color: 'var(--content-base-enable)',
                                  fontFamily: 'var(--font-sans)',
                                  cursor: 'pointer',
                                }}
                              >
                                <div
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '4px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                      color: 'var(--content-primary-enable)',
                                    }}
                                  >
                                    BRIEFING
                                  </span>
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-heading)',
                                      fontSize: 'var(--text-heading-4-font-size)',
                                      lineHeight: 'var(--text-heading-4-line-height)',
                                      fontWeight: '500',
                                    }}
                                  >
                                    {t(v.rev?.name)}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: 'var(--text-sm-font-size)',
                                      lineHeight: 'var(--text-sm-line-height)',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    {t(v.rev?.homeSub)}
                                  </span>
                                </div>
                                <div
                                  className="lt-gifbox"
                                  style={{
                                    position: 'relative',
                                    flex: 'none',
                                    width: '122px',
                                    aspectRatio: '16 / 9',
                                    overflow: 'hidden',
                                    background: 'var(--background-static-dark-raised)',
                                  }}
                                >
                                  <div className={`lt-mont ${s(v.rev?.cover?.fx)}`}>
                                    <img src={v.rev?.cover?.s1} alt="" draggable="false" className="lt-m1" />
                                    <img src={v.rev?.cover?.s2} alt="" draggable="false" className="lt-m2" />
                                    <img src={v.rev?.cover?.s3} alt="" draggable="false" className="lt-m3" />
                                    <span className="lt-fxl" aria-hidden="true" />
                                  </div>
                                  <button type="button" className="lt-vtag lt-vplay lt-sm" aria-label="Lire la vidéo">
                                    <svg
                                      className="lt-ic-play"
                                      width="8"
                                      height="10"
                                      viewBox="0 0 8 10"
                                      fill="currentColor"
                                      aria-hidden="true"
                                    >
                                      <path d="M0 0l8 5-8 5z" />
                                    </svg>
                                    <svg
                                      className="lt-ic-pause"
                                      width="8"
                                      height="10"
                                      viewBox="0 0 8 10"
                                      fill="currentColor"
                                      aria-hidden="true"
                                    >
                                      <path d="M0 0h3v10H0zM5 0h3v10H5z" />
                                    </svg>
                                  </button>
                                </div>
                              </div>
                              <div style={{ margin: '0 -16px', padding: '0 16px' }}>
                                <DS.Carousel items={v.topItems} />
                              </div>
                              {(v.vb?.fort?.leads || []).map((vv21, i21) => (
                                <Fragment key={i21}>
                                  <div
                                    className="lt-lead"
                                    data-gif={vv21?.key}
                                    role="link"
                                    tabIndex="0"
                                    onClick={vv21?.read}
                                    aria-label={vv21?.vtitle}
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '10px',
                                      cursor: 'pointer',
                                      borderBottom: '1px solid var(--border-secondary-enable)',
                                      paddingBottom: '16px',
                                    }}
                                  >
                                    <div
                                      className="lt-gifbox"
                                      style={{
                                        position: 'relative',
                                        width: '100%',
                                        aspectRatio: '16 / 9',
                                        overflow: 'hidden',
                                        background: 'var(--background-static-dark-raised)',
                                      }}
                                    >
                                      <div className={`lt-mont ${s(vv21?.fx)}`}>
                                        <img src={vv21?.s1} alt="" draggable="false" className="lt-m1" />
                                        <img src={vv21?.s2} alt="" draggable="false" className="lt-m2" />
                                        <img src={vv21?.s3} alt="" draggable="false" className="lt-m3" />
                                        <span className="lt-fxl" aria-hidden="true" />
                                      </div>
                                    </div>
                                    <h3
                                      style={{
                                        margin: '0',
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: '500',
                                        fontSize: 'var(--text-heading-2-font-size)',
                                        lineHeight: 'var(--text-heading-2-line-height)',
                                        color: 'var(--content-base-enable)',
                                        textWrap: 'pretty',
                                      }}
                                    >
                                      {t(vv21?.vtitle)}
                                    </h3>
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '8px',
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontFamily: 'var(--font-sans)',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          color: 'var(--content-tertiary-enable)',
                                        }}
                                      >
                                        {t(vv21?.rt)} min. de lecture
                                      </span>
                                      <DS.CardActions show={v.cardShow} />
                                    </div>
                                  </div>
                                </Fragment>
                              ))}
                              {v.notTabHome ? (
                                <>
                                  <div className="lt-notitle">
                                    <DS.Section
                                      variant="regions"
                                      label="Le Temps fort"
                                      mobile={v.mob}
                                      items={v.vb?.fort?.rest}
                                    />
                                  </div>
                                </>
                              ) : null}
                              {v.tabHome ? (
                                <>
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(2, minmax(0,1fr))',
                                      columnGap: '32px',
                                    }}
                                  >
                                    {(v.dh?.t_fort || []).map((it22, i22) => (
                                      <Fragment key={i22}>
                                        <div
                                          style={{
                                            padding: '16px 0',
                                            borderBottom: '1px solid var(--border-secondary-enable)',
                                          }}
                                        >
                                          <div
                                            data-gif={it22?.key}
                                            role="link"
                                            tabIndex="0"
                                            onClick={it22?.read}
                                            aria-label={it22?.title}
                                            style={{
                                              display: 'flex',
                                              gap: '14px',
                                              alignItems: 'flex-start',
                                              cursor: 'pointer',
                                              minWidth: '0',
                                            }}
                                          >
                                            <div
                                              style={{
                                                flex: '1',
                                                minWidth: '0',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '8px',
                                              }}
                                            >
                                              <h3
                                                style={{
                                                  margin: '0',
                                                  fontFamily: 'var(--font-heading)',
                                                  fontWeight: '500',
                                                  fontSize: 'var(--text-lg-font-size)',
                                                  lineHeight: '1.2',
                                                  color: 'var(--content-base-enable)',
                                                  textWrap: 'pretty',
                                                }}
                                              >
                                                {it22?.live ? (
                                                  <>
                                                    <span style={{ color: 'var(--content-primary-enable)' }}>
                                                      ● En direct –{' '}
                                                    </span>
                                                  </>
                                                ) : null}
                                                {t(it22?.title)}
                                              </h3>
                                              <span
                                                style={{
                                                  fontFamily: 'var(--font-sans)',
                                                  fontSize: 'var(--text-xs-font-size)',
                                                  lineHeight: 'var(--text-xs-line-height)',
                                                  color: 'var(--content-tertiary-enable)',
                                                }}
                                              >
                                                {t(it22?.meta)}
                                              </span>
                                            </div>
                                            <div
                                              style={{
                                                position: 'relative',
                                                flex: 'none',
                                                width: '132px',
                                                aspectRatio: '3 / 2',
                                                overflow: 'hidden',
                                                background: 'var(--background-secondary-enable)',
                                              }}
                                            >
                                              <img
                                                src={it22?.img}
                                                alt=""
                                                draggable="false"
                                                style={{
                                                  position: 'absolute',
                                                  inset: '0',
                                                  width: '100%',
                                                  height: '100%',
                                                  objectFit: 'cover',
                                                }}
                                              />
                                            </div>
                                          </div>
                                        </div>
                                      </Fragment>
                                    ))}
                                  </div>
                                </>
                              ) : null}
                              <DS.Section variant="opinions" label="Chroniques" mobile={v.mob} />
                              <DS.Section variant="regions" mobile={v.mob} items={v.vb?.regions?.rest} />
                              {(v.vb?.regions?.list || []).map((vv23, i23) => (
                                <Fragment key={i23}>
                                  <div
                                    data-gif={vv23?.key}
                                    role="link"
                                    tabIndex="0"
                                    onClick={vv23?.read}
                                    aria-label={vv23?.vtitle}
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '10px',
                                      cursor: 'pointer',
                                      borderTop: '1px solid var(--border-secondary-enable)',
                                      paddingTop: '16px',
                                    }}
                                  >
                                    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                      <div
                                        style={{
                                          flex: '1',
                                          minWidth: '0',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '8px',
                                        }}
                                      >
                                        <h3
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-heading)',
                                            fontWeight: '500',
                                            fontSize: 'var(--text-heading-4-font-size)',
                                            lineHeight: 'var(--text-heading-4-line-height)',
                                            color: 'var(--content-base-enable)',
                                            textWrap: 'pretty',
                                          }}
                                        >
                                          {t(vv23?.vtitle)}
                                        </h3>
                                      </div>
                                      <div
                                        className="lt-gifbox"
                                        style={{
                                          position: 'relative',
                                          flex: 'none',
                                          width: '122px',
                                          aspectRatio: '16 / 9',
                                          overflow: 'hidden',
                                          background: 'var(--background-static-dark-raised)',
                                        }}
                                      >
                                        <div className={`lt-mont ${s(vv23?.fx)}`}>
                                          <img src={vv23?.s1} alt="" draggable="false" className="lt-m1" />
                                          <img src={vv23?.s2} alt="" draggable="false" className="lt-m2" />
                                          <img src={vv23?.s3} alt="" draggable="false" className="lt-m3" />
                                          <span className="lt-fxl" aria-hidden="true" />
                                        </div>
                                      </div>
                                    </div>
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '8px',
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontFamily: 'var(--font-sans)',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          color: 'var(--content-tertiary-enable)',
                                        }}
                                      >
                                        {t(vv23?.rt)} min. de lecture
                                      </span>
                                      <DS.CardActions show={v.cardShow} />
                                    </div>
                                  </div>
                                </Fragment>
                              ))}
                              <DS.Section variant="suggestedRail" />
                              <section
                                data-home-vids="1"
                                style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}
                              >
                                <DS.Title label="Vidéos" linkLabel="Voir plus" showLink={v.yes} />
                                <div
                                  onScroll={v.hvOnScroll}
                                  onPointerDown={v.hvDown}
                                  onPointerMove={v.hvMove}
                                  onPointerUp={v.hvUp}
                                  onPointerCancel={v.hvUp}
                                  style={{
                                    margin: '0 -16px',
                                    padding: '0 16px',
                                    display: 'flex',
                                    gap: '10px',
                                    overflowX: 'auto',
                                    scrollSnapType: 'x mandatory',
                                    cursor: 'grab',
                                    touchAction: 'pan-x pan-y',
                                    overscrollBehaviorX: 'contain',
                                    scrollPadding: '0 16px',
                                    scrollbarWidth: 'none',
                                  }}
                                >
                                  {(v.homeVids || []).map((hv24, i24) => (
                                    <Fragment key={i24}>
                                      <div
                                        role="link"
                                        tabIndex="0"
                                        aria-label={hv24?.aria}
                                        style={{
                                          flex: '0 0 calc(100% - 28px)',
                                          scrollSnapAlign: 'start',
                                          cursor: 'pointer',
                                        }}
                                      >
                                        <div
                                          data-hvmedia="1"
                                          style={{
                                            position: 'relative',
                                            width: '100%',
                                            aspectRatio: '4 / 5',
                                            overflow: 'hidden',
                                            borderRadius: '4px',
                                            background: 'var(--background-static-dark-raised)',
                                          }}
                                        >
                                          <img
                                            src={hv24?.poster}
                                            alt=""
                                            draggable="false"
                                            style={{
                                              position: 'absolute',
                                              inset: '0',
                                              width: '100%',
                                              height: '100%',
                                              objectFit: 'cover',
                                            }}
                                          />
                                          {hv24?.hasClip ? (
                                            <>
                                              <video
                                                data-hv={hv24?.i}
                                                src={hv24?.clip}
                                                muted
                                                loop
                                                playsInline
                                                preload="metadata"
                                                style={{
                                                  position: 'absolute',
                                                  inset: '0',
                                                  width: '100%',
                                                  height: '100%',
                                                  objectFit: 'cover',
                                                  pointerEvents: 'none',
                                                }}
                                              />
                                            </>
                                          ) : null}
                                          <div
                                            aria-hidden="true"
                                            style={{
                                              position: 'absolute',
                                              inset: '0',
                                              background:
                                                'linear-gradient(180deg, transparent 40%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                              pointerEvents: 'none',
                                            }}
                                          />
                                          {hv24?.bigPlay ? (
                                            <>
                                              <span
                                                aria-hidden="true"
                                                style={{
                                                  position: 'absolute',
                                                  zIndex: '2',
                                                  left: '50%',
                                                  top: '42%',
                                                  transform: 'translate(-50%, -50%)',
                                                  height: '52px',
                                                  padding: '0 20px 0 14px',
                                                  borderRadius: '9999px',
                                                  background:
                                                    'color-mix(in srgb, var(--background-static-dark) 72%, transparent)',
                                                  backdropFilter: 'blur(8px)',
                                                  WebkitBackdropFilter: 'blur(8px)',
                                                  color: 'var(--content-static-light)',
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: '8px',
                                                  fontFamily: 'var(--font-sans)',
                                                  fontSize: 'var(--text-md-font-size)',
                                                  fontWeight: '500',
                                                  pointerEvents: 'none',
                                                }}
                                              >
                                                <DS.Glyph name="Play" size="24" />
                                                {t(hv24?.dur)}
                                              </span>
                                            </>
                                          ) : null}
                                          {hv24?.smallDur ? (
                                            <>
                                              <span
                                                style={{
                                                  position: 'absolute',
                                                  left: '10px',
                                                  top: '10px',
                                                  height: '24px',
                                                  padding: '0 8px 0 4px',
                                                  borderRadius: '9999px',
                                                  background: 'var(--background-scrim)',
                                                  color: 'var(--content-static-light)',
                                                  fontSize: 'var(--text-xs-font-size)',
                                                  fontWeight: '600',
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: '2px',
                                                }}
                                              >
                                                <DS.Glyph name="Play" size="16" />
                                                {t(hv24?.dur)}
                                              </span>
                                            </>
                                          ) : null}
                                          <div
                                            style={{
                                              position: 'absolute',
                                              left: '14px',
                                              right: '14px',
                                              bottom: '22px',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '8px',
                                              color: 'var(--content-static-light)',
                                              pointerEvents: 'none',
                                            }}
                                          >
                                            {hv24?.subOn ? (
                                              <>
                                                <span
                                                  style={{
                                                    alignSelf: 'center',
                                                    textAlign: 'center',
                                                    padding: '3px 8px',
                                                    borderRadius: '4px',
                                                    background: 'var(--background-scrim)',
                                                    fontSize: 'var(--text-sm-font-size)',
                                                    lineHeight: 'var(--text-sm-line-height)',
                                                    fontWeight: '500',
                                                  }}
                                                >
                                                  {t(hv24?.sub)}
                                                </span>
                                              </>
                                            ) : null}
                                            {hv24?.showTitle ? (
                                              <>
                                                <span
                                                  style={{
                                                    fontSize: 'var(--text-xs-font-size)',
                                                    lineHeight: 'var(--text-xs-line-height)',
                                                    fontWeight: '600',
                                                    letterSpacing: '.04em',
                                                    textTransform: 'uppercase',
                                                  }}
                                                >
                                                  Vidéo · {t(hv24?.rub)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontFamily: 'var(--font-heading)',
                                                    fontSize: 'var(--text-lg-font-size)',
                                                    lineHeight: 'var(--text-lg-line-height)',
                                                    fontWeight: '500',
                                                    textWrap: 'pretty',
                                                  }}
                                                >
                                                  {t(hv24?.title)}
                                                </span>
                                              </>
                                            ) : null}
                                          </div>
                                          <button
                                            type="button"
                                            data-hvmute="1"
                                            aria-label="Activer le son"
                                            style={{
                                              position: 'absolute',
                                              zIndex: '3',
                                              right: '6px',
                                              top: '6px',
                                              width: '44px',
                                              height: '44px',
                                              padding: '0',
                                              border: '0',
                                              borderRadius: '9999px',
                                              background: 'transparent',
                                              color: 'var(--content-static-light)',
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'center',
                                              cursor: 'pointer',
                                              pointerEvents: 'auto',
                                            }}
                                          >
                                            <span
                                              style={{
                                                width: '32px',
                                                height: '32px',
                                                borderRadius: '9999px',
                                                background: 'var(--background-scrim)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                              }}
                                            >
                                              <span className="hvm-off" style={{ display: 'flex' }}>
                                                <DS.Glyph name="Mute" size="18" />
                                              </span>
                                              <span className="hvm-on" style={{ display: 'flex' }}>
                                                <DS.Glyph name="Volume" size="18" />
                                              </span>
                                            </span>
                                          </button>
                                          <div
                                            data-hvprog="1"
                                            data-scrub="1"
                                            role="slider"
                                            aria-label="Progression de la vidéo"
                                            style={{
                                              position: 'absolute',
                                              zIndex: '4',
                                              left: '0',
                                              right: '0',
                                              bottom: '0',
                                              height: '32px',
                                              display: 'flex',
                                              alignItems: 'flex-end',
                                              opacity: '0',
                                              transition: 'opacity .2s',
                                              pointerEvents: 'auto',
                                            }}
                                          >
                                            <div
                                              className="lt-trk"
                                              style={{
                                                width: '100%',
                                                background:
                                                  'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                              }}
                                            >
                                              <div
                                                data-fill="1"
                                                style={{
                                                  height: '100%',
                                                  width: '0%',
                                                  background: 'var(--content-static-light)',
                                                  transition: 'width .4s linear',
                                                }}
                                              />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </Fragment>
                                  ))}
                                </div>
                                <div
                                  aria-hidden="true"
                                  style={{
                                    position: 'relative',
                                    height: '4px',
                                    margin: '0 auto',
                                    width: '120px',
                                    borderRadius: '9999px',
                                    background: 'var(--border-secondary-enable)',
                                    overflow: 'hidden',
                                  }}
                                >
                                  <div
                                    data-hvthumb="1"
                                    style={{
                                      position: 'absolute',
                                      top: '0',
                                      bottom: '0',
                                      left: `${s(v.hvBar?.left)}`,
                                      width: `${s(v.hvBar?.width)}`,
                                      borderRadius: '9999px',
                                      background: 'var(--content-base-enable)',
                                      transition: 'left .12s linear',
                                    }}
                                  />
                                </div>
                                <span
                                  style={{
                                    alignSelf: 'center',
                                    marginTop: '-8px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-xs-font-size)',
                                    lineHeight: 'var(--text-xs-line-height)',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                  data-hvlabel="1"
                                >
                                  {t(v.hvBar?.label)}
                                </span>
                              </section>
                              <DS.Section variant="editorsRail" />
                              {v.notTabHome ? (
                                <>
                                  <DS.Section
                                    variant="dossier"
                                    label="Guerre en Ukraine"
                                    mobile={v.mob}
                                    items={v.vb?.dossier?.rest}
                                  />
                                  {(v.vb?.dossier?.leads || []).map((vv25, i25) => (
                                    <Fragment key={i25}>
                                      <div
                                        className="lt-lead"
                                        data-gif={vv25?.key}
                                        role="link"
                                        tabIndex="0"
                                        onClick={vv25?.read}
                                        aria-label={vv25?.vtitle}
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '10px',
                                          cursor: 'pointer',
                                          borderTop: '1px solid var(--border-secondary-enable)',
                                          paddingTop: '16px',
                                        }}
                                      >
                                        <div
                                          className="lt-gifbox"
                                          style={{
                                            position: 'relative',
                                            width: '100%',
                                            aspectRatio: '16 / 9',
                                            overflow: 'hidden',
                                            background: 'var(--background-static-dark-raised)',
                                          }}
                                        >
                                          <div className={`lt-mont ${s(vv25?.fx)}`}>
                                            <img src={vv25?.s1} alt="" draggable="false" className="lt-m1" />
                                            <img src={vv25?.s2} alt="" draggable="false" className="lt-m2" />
                                            <img src={vv25?.s3} alt="" draggable="false" className="lt-m3" />
                                            <span className="lt-fxl" aria-hidden="true" />
                                          </div>
                                        </div>
                                        <h3
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-heading)',
                                            fontWeight: '500',
                                            fontSize: 'var(--text-heading-2-font-size)',
                                            lineHeight: 'var(--text-heading-2-line-height)',
                                            color: 'var(--content-base-enable)',
                                            textWrap: 'pretty',
                                          }}
                                        >
                                          {t(vv25?.vtitle)}
                                        </h3>
                                        <div
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              lineHeight: 'var(--text-xs-line-height)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            {t(vv25?.rt)} min. de lecture
                                          </span>
                                          <DS.CardActions show={v.cardShow} />
                                        </div>
                                      </div>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.tabHome ? (
                                <>
                                  {(v.dh?.t_dossier || []).map((sx26, i26) => (
                                    <Fragment key={i26}>
                                      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <DS.Title label="Guerre en Ukraine" linkLabel="Voir plus" showLink={v.yes} />
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)',
                                            gap: '24px',
                                            alignItems: 'start',
                                          }}
                                        >
                                          <div>
                                            {(sx26?.big || []).map((it27, i27) => (
                                              <Fragment key={i27}>
                                                <div
                                                  data-gif={it27?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it27?.read}
                                                  aria-label={it27?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it27?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it27?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it27?.fx)}`}>
                                                          <img
                                                            src={it27?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it27?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it27?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it27?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it27?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it27?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it27?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it27?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it27?.title)}
                                                  </h3>
                                                  {it27?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it27?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it27?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '20px',
                                              paddingLeft: '24px',
                                              borderLeft: '1px solid var(--border-secondary-enable)',
                                            }}
                                          >
                                            {(sx26?.side || []).map((it28, i28) => (
                                              <Fragment key={i28}>
                                                <div
                                                  data-gif={it28?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it28?.read}
                                                  aria-label={it28?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it28?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it28?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it28?.fx)}`}>
                                                          <img
                                                            src={it28?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it28?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it28?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it28?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it28?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it28?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it28?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it28?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it28?.title)}
                                                  </h3>
                                                  {it28?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it28?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it28?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                        {sx26?.hasMore ? (
                                          <>
                                            <div
                                              style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
                                                gap: '24px',
                                                paddingTop: '16px',
                                                borderTop: '1px solid var(--border-secondary-enable)',
                                              }}
                                            >
                                              {(sx26?.more || []).map((it29, i29) => (
                                                <Fragment key={i29}>
                                                  <div
                                                    data-gif={it29?.key}
                                                    role="link"
                                                    tabIndex="0"
                                                    onClick={it29?.read}
                                                    aria-label={it29?.title}
                                                    className=""
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '8px',
                                                      cursor: 'pointer',
                                                      minWidth: '0',
                                                    }}
                                                  >
                                                    {it29?.isVid ? (
                                                      <>
                                                        <div
                                                          className="lt-gifbox"
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it29?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-static-dark-raised)',
                                                          }}
                                                        >
                                                          <div className={`lt-mont ${s(it29?.fx)}`}>
                                                            <img
                                                              src={it29?.s1}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m1"
                                                            />
                                                            <img
                                                              src={it29?.s2}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m2"
                                                            />
                                                            <img
                                                              src={it29?.s3}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m3"
                                                            />
                                                            <span className="lt-fxl" aria-hidden="true" />
                                                          </div>
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    {it29?.isImg ? (
                                                      <>
                                                        <div
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it29?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-secondary-enable)',
                                                          }}
                                                        >
                                                          <img
                                                            src={it29?.img}
                                                            alt=""
                                                            draggable="false"
                                                            style={{
                                                              position: 'absolute',
                                                              inset: '0',
                                                              width: '100%',
                                                              height: '100%',
                                                              objectFit: 'cover',
                                                            }}
                                                          />
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    <h3
                                                      style={{
                                                        margin: '0',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: '500',
                                                        fontSize: `${s(it29?.fs)}`,
                                                        lineHeight: '1.2',
                                                        color: 'var(--content-base-enable)',
                                                        textWrap: 'pretty',
                                                      }}
                                                    >
                                                      {it29?.live ? (
                                                        <>
                                                          <span style={{ color: 'var(--content-primary-enable)' }}>
                                                            ● En direct –{' '}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      {t(it29?.title)}
                                                    </h3>
                                                    {it29?.hasChapo ? (
                                                      <>
                                                        <p
                                                          style={{
                                                            margin: '0',
                                                            fontFamily: 'var(--font-sans)',
                                                            fontSize: 'var(--text-sm-font-size)',
                                                            lineHeight: 'var(--text-sm-line-height)',
                                                            color: 'var(--content-secondary-enable)',
                                                          }}
                                                        >
                                                          {t(it29?.chapo)}
                                                        </p>
                                                      </>
                                                    ) : null}
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: 'var(--text-xs-font-size)',
                                                        lineHeight: 'var(--text-xs-line-height)',
                                                        color: 'var(--content-tertiary-enable)',
                                                      }}
                                                    >
                                                      {t(it29?.meta)}
                                                    </span>
                                                  </div>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </>
                                        ) : null}
                                      </section>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              <DS.Section variant="mostReadRail" />
                              {v.notTabHome ? (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <DS.Title label="Monde" linkLabel="Voir plus" showLink={v.yes} />
                                    {(v.vb?.monde?.leads || []).map((vv30, i30) => (
                                      <Fragment key={i30}>
                                        <div
                                          className="lt-lead"
                                          data-gif={vv30?.key}
                                          role="link"
                                          tabIndex="0"
                                          onClick={vv30?.read}
                                          aria-label={vv30?.vtitle}
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '10px',
                                            cursor: 'pointer',
                                            borderBottom: '1px solid var(--border-secondary-enable)',
                                            paddingBottom: '16px',
                                          }}
                                        >
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              width: '100%',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv30?.fx)}`}>
                                              <img src={vv30?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv30?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv30?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                          <h3
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-heading)',
                                              fontWeight: '500',
                                              fontSize: 'var(--text-heading-2-font-size)',
                                              lineHeight: 'var(--text-heading-2-line-height)',
                                              color: 'var(--content-base-enable)',
                                              textWrap: 'pretty',
                                            }}
                                          >
                                            {t(vv30?.vtitle)}
                                          </h3>
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                              gap: '8px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: 'var(--text-xs-font-size)',
                                                lineHeight: 'var(--text-xs-line-height)',
                                                color: 'var(--content-tertiary-enable)',
                                              }}
                                            >
                                              {t(vv30?.rt)} min. de lecture
                                            </span>
                                            <DS.CardActions show={v.cardShow} />
                                          </div>
                                        </div>
                                      </Fragment>
                                    ))}
                                    <div className="lt-notitle">
                                      <DS.Section variant="monde" mobile={v.mob} items={v.vb?.monde?.rest} />
                                    </div>
                                  </div>
                                  {(v.vb?.monde?.list || []).map((vv31, i31) => (
                                    <Fragment key={i31}>
                                      <div
                                        data-gif={vv31?.key}
                                        role="link"
                                        tabIndex="0"
                                        onClick={vv31?.read}
                                        aria-label={vv31?.vtitle}
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '10px',
                                          cursor: 'pointer',
                                          borderTop: '1px solid var(--border-secondary-enable)',
                                          paddingTop: '16px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                          <div
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '8px',
                                            }}
                                          >
                                            <h3
                                              style={{
                                                margin: '0',
                                                fontFamily: 'var(--font-heading)',
                                                fontWeight: '500',
                                                fontSize: 'var(--text-heading-4-font-size)',
                                                lineHeight: 'var(--text-heading-4-line-height)',
                                                color: 'var(--content-base-enable)',
                                                textWrap: 'pretty',
                                              }}
                                            >
                                              {t(vv31?.vtitle)}
                                            </h3>
                                          </div>
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              flex: 'none',
                                              width: '122px',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv31?.fx)}`}>
                                              <img src={vv31?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv31?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv31?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              lineHeight: 'var(--text-xs-line-height)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            {t(vv31?.rt)} min. de lecture
                                          </span>
                                          <DS.CardActions show={v.cardShow} />
                                        </div>
                                      </div>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.tabHome ? (
                                <>
                                  {(v.dh?.t_monde || []).map((sx32, i32) => (
                                    <Fragment key={i32}>
                                      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <DS.Title label="Monde" linkLabel="Voir plus" showLink={v.yes} />
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)',
                                            gap: '24px',
                                            alignItems: 'start',
                                          }}
                                        >
                                          <div>
                                            {(sx32?.big || []).map((it33, i33) => (
                                              <Fragment key={i33}>
                                                <div
                                                  data-gif={it33?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it33?.read}
                                                  aria-label={it33?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it33?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it33?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it33?.fx)}`}>
                                                          <img
                                                            src={it33?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it33?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it33?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it33?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it33?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it33?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it33?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it33?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it33?.title)}
                                                  </h3>
                                                  {it33?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it33?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it33?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '20px',
                                              paddingLeft: '24px',
                                              borderLeft: '1px solid var(--border-secondary-enable)',
                                            }}
                                          >
                                            {(sx32?.side || []).map((it34, i34) => (
                                              <Fragment key={i34}>
                                                <div
                                                  data-gif={it34?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it34?.read}
                                                  aria-label={it34?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it34?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it34?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it34?.fx)}`}>
                                                          <img
                                                            src={it34?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it34?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it34?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it34?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it34?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it34?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it34?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it34?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it34?.title)}
                                                  </h3>
                                                  {it34?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it34?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it34?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                        {sx32?.hasMore ? (
                                          <>
                                            <div
                                              style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
                                                gap: '24px',
                                                paddingTop: '16px',
                                                borderTop: '1px solid var(--border-secondary-enable)',
                                              }}
                                            >
                                              {(sx32?.more || []).map((it35, i35) => (
                                                <Fragment key={i35}>
                                                  <div
                                                    data-gif={it35?.key}
                                                    role="link"
                                                    tabIndex="0"
                                                    onClick={it35?.read}
                                                    aria-label={it35?.title}
                                                    className=""
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '8px',
                                                      cursor: 'pointer',
                                                      minWidth: '0',
                                                    }}
                                                  >
                                                    {it35?.isVid ? (
                                                      <>
                                                        <div
                                                          className="lt-gifbox"
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it35?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-static-dark-raised)',
                                                          }}
                                                        >
                                                          <div className={`lt-mont ${s(it35?.fx)}`}>
                                                            <img
                                                              src={it35?.s1}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m1"
                                                            />
                                                            <img
                                                              src={it35?.s2}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m2"
                                                            />
                                                            <img
                                                              src={it35?.s3}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m3"
                                                            />
                                                            <span className="lt-fxl" aria-hidden="true" />
                                                          </div>
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    {it35?.isImg ? (
                                                      <>
                                                        <div
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it35?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-secondary-enable)',
                                                          }}
                                                        >
                                                          <img
                                                            src={it35?.img}
                                                            alt=""
                                                            draggable="false"
                                                            style={{
                                                              position: 'absolute',
                                                              inset: '0',
                                                              width: '100%',
                                                              height: '100%',
                                                              objectFit: 'cover',
                                                            }}
                                                          />
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    <h3
                                                      style={{
                                                        margin: '0',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: '500',
                                                        fontSize: `${s(it35?.fs)}`,
                                                        lineHeight: '1.2',
                                                        color: 'var(--content-base-enable)',
                                                        textWrap: 'pretty',
                                                      }}
                                                    >
                                                      {it35?.live ? (
                                                        <>
                                                          <span style={{ color: 'var(--content-primary-enable)' }}>
                                                            ● En direct –{' '}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      {t(it35?.title)}
                                                    </h3>
                                                    {it35?.hasChapo ? (
                                                      <>
                                                        <p
                                                          style={{
                                                            margin: '0',
                                                            fontFamily: 'var(--font-sans)',
                                                            fontSize: 'var(--text-sm-font-size)',
                                                            lineHeight: 'var(--text-sm-line-height)',
                                                            color: 'var(--content-secondary-enable)',
                                                          }}
                                                        >
                                                          {t(it35?.chapo)}
                                                        </p>
                                                      </>
                                                    ) : null}
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: 'var(--text-xs-font-size)',
                                                        lineHeight: 'var(--text-xs-line-height)',
                                                        color: 'var(--content-tertiary-enable)',
                                                      }}
                                                    >
                                                      {t(it35?.meta)}
                                                    </span>
                                                  </div>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </>
                                        ) : null}
                                      </section>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.notTabHome ? (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <DS.Title label="Suisse" linkLabel="Voir plus" showLink={v.yes} />
                                    {(v.vb?.suisse?.leads || []).map((vv36, i36) => (
                                      <Fragment key={i36}>
                                        <div
                                          className="lt-lead"
                                          data-gif={vv36?.key}
                                          role="link"
                                          tabIndex="0"
                                          onClick={vv36?.read}
                                          aria-label={vv36?.vtitle}
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '10px',
                                            cursor: 'pointer',
                                            borderBottom: '1px solid var(--border-secondary-enable)',
                                            paddingBottom: '16px',
                                          }}
                                        >
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              width: '100%',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv36?.fx)}`}>
                                              <img src={vv36?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv36?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv36?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                          <h3
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-heading)',
                                              fontWeight: '500',
                                              fontSize: 'var(--text-heading-2-font-size)',
                                              lineHeight: 'var(--text-heading-2-line-height)',
                                              color: 'var(--content-base-enable)',
                                              textWrap: 'pretty',
                                            }}
                                          >
                                            {t(vv36?.vtitle)}
                                          </h3>
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                              gap: '8px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: 'var(--text-xs-font-size)',
                                                lineHeight: 'var(--text-xs-line-height)',
                                                color: 'var(--content-tertiary-enable)',
                                              }}
                                            >
                                              {t(vv36?.rt)} min. de lecture
                                            </span>
                                            <DS.CardActions show={v.cardShow} />
                                          </div>
                                        </div>
                                      </Fragment>
                                    ))}
                                    <div className="lt-notitle">
                                      <DS.Section variant="suisse" mobile={v.mob} items={v.vb?.suisse?.rest} />
                                    </div>
                                  </div>
                                  {(v.vb?.suisse?.list || []).map((vv37, i37) => (
                                    <Fragment key={i37}>
                                      <div
                                        data-gif={vv37?.key}
                                        role="link"
                                        tabIndex="0"
                                        onClick={vv37?.read}
                                        aria-label={vv37?.vtitle}
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '10px',
                                          cursor: 'pointer',
                                          borderTop: '1px solid var(--border-secondary-enable)',
                                          paddingTop: '16px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                          <div
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '8px',
                                            }}
                                          >
                                            <h3
                                              style={{
                                                margin: '0',
                                                fontFamily: 'var(--font-heading)',
                                                fontWeight: '500',
                                                fontSize: 'var(--text-heading-4-font-size)',
                                                lineHeight: 'var(--text-heading-4-line-height)',
                                                color: 'var(--content-base-enable)',
                                                textWrap: 'pretty',
                                              }}
                                            >
                                              {t(vv37?.vtitle)}
                                            </h3>
                                          </div>
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              flex: 'none',
                                              width: '122px',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv37?.fx)}`}>
                                              <img src={vv37?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv37?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv37?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              lineHeight: 'var(--text-xs-line-height)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            {t(vv37?.rt)} min. de lecture
                                          </span>
                                          <DS.CardActions show={v.cardShow} />
                                        </div>
                                      </div>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.tabHome ? (
                                <>
                                  {(v.dh?.t_suisse || []).map((sx38, i38) => (
                                    <Fragment key={i38}>
                                      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <DS.Title label="Suisse" linkLabel="Voir plus" showLink={v.yes} />
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)',
                                            gap: '24px',
                                            alignItems: 'start',
                                          }}
                                        >
                                          <div>
                                            {(sx38?.big || []).map((it39, i39) => (
                                              <Fragment key={i39}>
                                                <div
                                                  data-gif={it39?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it39?.read}
                                                  aria-label={it39?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it39?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it39?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it39?.fx)}`}>
                                                          <img
                                                            src={it39?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it39?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it39?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it39?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it39?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it39?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it39?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it39?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it39?.title)}
                                                  </h3>
                                                  {it39?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it39?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it39?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '20px',
                                              paddingLeft: '24px',
                                              borderLeft: '1px solid var(--border-secondary-enable)',
                                            }}
                                          >
                                            {(sx38?.side || []).map((it40, i40) => (
                                              <Fragment key={i40}>
                                                <div
                                                  data-gif={it40?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it40?.read}
                                                  aria-label={it40?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it40?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it40?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it40?.fx)}`}>
                                                          <img
                                                            src={it40?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it40?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it40?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it40?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it40?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it40?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it40?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it40?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it40?.title)}
                                                  </h3>
                                                  {it40?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it40?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it40?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                        {sx38?.hasMore ? (
                                          <>
                                            <div
                                              style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
                                                gap: '24px',
                                                paddingTop: '16px',
                                                borderTop: '1px solid var(--border-secondary-enable)',
                                              }}
                                            >
                                              {(sx38?.more || []).map((it41, i41) => (
                                                <Fragment key={i41}>
                                                  <div
                                                    data-gif={it41?.key}
                                                    role="link"
                                                    tabIndex="0"
                                                    onClick={it41?.read}
                                                    aria-label={it41?.title}
                                                    className=""
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '8px',
                                                      cursor: 'pointer',
                                                      minWidth: '0',
                                                    }}
                                                  >
                                                    {it41?.isVid ? (
                                                      <>
                                                        <div
                                                          className="lt-gifbox"
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it41?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-static-dark-raised)',
                                                          }}
                                                        >
                                                          <div className={`lt-mont ${s(it41?.fx)}`}>
                                                            <img
                                                              src={it41?.s1}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m1"
                                                            />
                                                            <img
                                                              src={it41?.s2}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m2"
                                                            />
                                                            <img
                                                              src={it41?.s3}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m3"
                                                            />
                                                            <span className="lt-fxl" aria-hidden="true" />
                                                          </div>
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    {it41?.isImg ? (
                                                      <>
                                                        <div
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it41?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-secondary-enable)',
                                                          }}
                                                        >
                                                          <img
                                                            src={it41?.img}
                                                            alt=""
                                                            draggable="false"
                                                            style={{
                                                              position: 'absolute',
                                                              inset: '0',
                                                              width: '100%',
                                                              height: '100%',
                                                              objectFit: 'cover',
                                                            }}
                                                          />
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    <h3
                                                      style={{
                                                        margin: '0',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: '500',
                                                        fontSize: `${s(it41?.fs)}`,
                                                        lineHeight: '1.2',
                                                        color: 'var(--content-base-enable)',
                                                        textWrap: 'pretty',
                                                      }}
                                                    >
                                                      {it41?.live ? (
                                                        <>
                                                          <span style={{ color: 'var(--content-primary-enable)' }}>
                                                            ● En direct –{' '}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      {t(it41?.title)}
                                                    </h3>
                                                    {it41?.hasChapo ? (
                                                      <>
                                                        <p
                                                          style={{
                                                            margin: '0',
                                                            fontFamily: 'var(--font-sans)',
                                                            fontSize: 'var(--text-sm-font-size)',
                                                            lineHeight: 'var(--text-sm-line-height)',
                                                            color: 'var(--content-secondary-enable)',
                                                          }}
                                                        >
                                                          {t(it41?.chapo)}
                                                        </p>
                                                      </>
                                                    ) : null}
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: 'var(--text-xs-font-size)',
                                                        lineHeight: 'var(--text-xs-line-height)',
                                                        color: 'var(--content-tertiary-enable)',
                                                      }}
                                                    >
                                                      {t(it41?.meta)}
                                                    </span>
                                                  </div>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </>
                                        ) : null}
                                      </section>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.notTabHome ? (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <DS.Title label="Économie" linkLabel="Voir plus" showLink={v.yes} />
                                    {(v.vb?.economie?.leads || []).map((vv42, i42) => (
                                      <Fragment key={i42}>
                                        <div
                                          className="lt-lead"
                                          data-gif={vv42?.key}
                                          role="link"
                                          tabIndex="0"
                                          onClick={vv42?.read}
                                          aria-label={vv42?.vtitle}
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '10px',
                                            cursor: 'pointer',
                                            borderBottom: '1px solid var(--border-secondary-enable)',
                                            paddingBottom: '16px',
                                          }}
                                        >
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              width: '100%',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv42?.fx)}`}>
                                              <img src={vv42?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv42?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv42?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                          <h3
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-heading)',
                                              fontWeight: '500',
                                              fontSize: 'var(--text-heading-2-font-size)',
                                              lineHeight: 'var(--text-heading-2-line-height)',
                                              color: 'var(--content-base-enable)',
                                              textWrap: 'pretty',
                                            }}
                                          >
                                            {t(vv42?.vtitle)}
                                          </h3>
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                              gap: '8px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: 'var(--text-xs-font-size)',
                                                lineHeight: 'var(--text-xs-line-height)',
                                                color: 'var(--content-tertiary-enable)',
                                              }}
                                            >
                                              {t(vv42?.rt)} min. de lecture
                                            </span>
                                            <DS.CardActions show={v.cardShow} />
                                          </div>
                                        </div>
                                      </Fragment>
                                    ))}
                                    <div className="lt-notitle">
                                      <DS.Section variant="economie" mobile={v.mob} items={v.vb?.economie?.rest} />
                                    </div>
                                  </div>
                                  {(v.vb?.economie?.list || []).map((vv43, i43) => (
                                    <Fragment key={i43}>
                                      <div
                                        data-gif={vv43?.key}
                                        role="link"
                                        tabIndex="0"
                                        onClick={vv43?.read}
                                        aria-label={vv43?.vtitle}
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '10px',
                                          cursor: 'pointer',
                                          borderTop: '1px solid var(--border-secondary-enable)',
                                          paddingTop: '16px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                          <div
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '8px',
                                            }}
                                          >
                                            <h3
                                              style={{
                                                margin: '0',
                                                fontFamily: 'var(--font-heading)',
                                                fontWeight: '500',
                                                fontSize: 'var(--text-heading-4-font-size)',
                                                lineHeight: 'var(--text-heading-4-line-height)',
                                                color: 'var(--content-base-enable)',
                                                textWrap: 'pretty',
                                              }}
                                            >
                                              {t(vv43?.vtitle)}
                                            </h3>
                                          </div>
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              flex: 'none',
                                              width: '122px',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv43?.fx)}`}>
                                              <img src={vv43?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv43?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv43?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              lineHeight: 'var(--text-xs-line-height)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            {t(vv43?.rt)} min. de lecture
                                          </span>
                                          <DS.CardActions show={v.cardShow} />
                                        </div>
                                      </div>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.tabHome ? (
                                <>
                                  {(v.dh?.t_economie || []).map((sx44, i44) => (
                                    <Fragment key={i44}>
                                      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <DS.Title label="Économie" linkLabel="Voir plus" showLink={v.yes} />
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)',
                                            gap: '24px',
                                            alignItems: 'start',
                                          }}
                                        >
                                          <div>
                                            {(sx44?.big || []).map((it45, i45) => (
                                              <Fragment key={i45}>
                                                <div
                                                  data-gif={it45?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it45?.read}
                                                  aria-label={it45?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it45?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it45?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it45?.fx)}`}>
                                                          <img
                                                            src={it45?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it45?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it45?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it45?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it45?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it45?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it45?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it45?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it45?.title)}
                                                  </h3>
                                                  {it45?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it45?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it45?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '20px',
                                              paddingLeft: '24px',
                                              borderLeft: '1px solid var(--border-secondary-enable)',
                                            }}
                                          >
                                            {(sx44?.side || []).map((it46, i46) => (
                                              <Fragment key={i46}>
                                                <div
                                                  data-gif={it46?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it46?.read}
                                                  aria-label={it46?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it46?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it46?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it46?.fx)}`}>
                                                          <img
                                                            src={it46?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it46?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it46?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it46?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it46?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it46?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it46?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it46?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it46?.title)}
                                                  </h3>
                                                  {it46?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it46?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it46?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                        {sx44?.hasMore ? (
                                          <>
                                            <div
                                              style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
                                                gap: '24px',
                                                paddingTop: '16px',
                                                borderTop: '1px solid var(--border-secondary-enable)',
                                              }}
                                            >
                                              {(sx44?.more || []).map((it47, i47) => (
                                                <Fragment key={i47}>
                                                  <div
                                                    data-gif={it47?.key}
                                                    role="link"
                                                    tabIndex="0"
                                                    onClick={it47?.read}
                                                    aria-label={it47?.title}
                                                    className=""
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '8px',
                                                      cursor: 'pointer',
                                                      minWidth: '0',
                                                    }}
                                                  >
                                                    {it47?.isVid ? (
                                                      <>
                                                        <div
                                                          className="lt-gifbox"
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it47?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-static-dark-raised)',
                                                          }}
                                                        >
                                                          <div className={`lt-mont ${s(it47?.fx)}`}>
                                                            <img
                                                              src={it47?.s1}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m1"
                                                            />
                                                            <img
                                                              src={it47?.s2}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m2"
                                                            />
                                                            <img
                                                              src={it47?.s3}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m3"
                                                            />
                                                            <span className="lt-fxl" aria-hidden="true" />
                                                          </div>
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    {it47?.isImg ? (
                                                      <>
                                                        <div
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it47?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-secondary-enable)',
                                                          }}
                                                        >
                                                          <img
                                                            src={it47?.img}
                                                            alt=""
                                                            draggable="false"
                                                            style={{
                                                              position: 'absolute',
                                                              inset: '0',
                                                              width: '100%',
                                                              height: '100%',
                                                              objectFit: 'cover',
                                                            }}
                                                          />
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    <h3
                                                      style={{
                                                        margin: '0',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: '500',
                                                        fontSize: `${s(it47?.fs)}`,
                                                        lineHeight: '1.2',
                                                        color: 'var(--content-base-enable)',
                                                        textWrap: 'pretty',
                                                      }}
                                                    >
                                                      {it47?.live ? (
                                                        <>
                                                          <span style={{ color: 'var(--content-primary-enable)' }}>
                                                            ● En direct –{' '}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      {t(it47?.title)}
                                                    </h3>
                                                    {it47?.hasChapo ? (
                                                      <>
                                                        <p
                                                          style={{
                                                            margin: '0',
                                                            fontFamily: 'var(--font-sans)',
                                                            fontSize: 'var(--text-sm-font-size)',
                                                            lineHeight: 'var(--text-sm-line-height)',
                                                            color: 'var(--content-secondary-enable)',
                                                          }}
                                                        >
                                                          {t(it47?.chapo)}
                                                        </p>
                                                      </>
                                                    ) : null}
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: 'var(--text-xs-font-size)',
                                                        lineHeight: 'var(--text-xs-line-height)',
                                                        color: 'var(--content-tertiary-enable)',
                                                      }}
                                                    >
                                                      {t(it47?.meta)}
                                                    </span>
                                                  </div>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </>
                                        ) : null}
                                      </section>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              <DS.Section variant="chappatte" mobile={v.mob} />
                              {v.notTabHome ? (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <DS.Title label="Sciences" linkLabel="Voir plus" showLink={v.yes} />
                                    {(v.vb?.sciences?.leads || []).map((vv48, i48) => (
                                      <Fragment key={i48}>
                                        <div
                                          className="lt-lead"
                                          data-gif={vv48?.key}
                                          role="link"
                                          tabIndex="0"
                                          onClick={vv48?.read}
                                          aria-label={vv48?.vtitle}
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '10px',
                                            cursor: 'pointer',
                                            borderBottom: '1px solid var(--border-secondary-enable)',
                                            paddingBottom: '16px',
                                          }}
                                        >
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              width: '100%',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv48?.fx)}`}>
                                              <img src={vv48?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv48?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv48?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                          <h3
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-heading)',
                                              fontWeight: '500',
                                              fontSize: 'var(--text-heading-2-font-size)',
                                              lineHeight: 'var(--text-heading-2-line-height)',
                                              color: 'var(--content-base-enable)',
                                              textWrap: 'pretty',
                                            }}
                                          >
                                            {t(vv48?.vtitle)}
                                          </h3>
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                              gap: '8px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: 'var(--text-xs-font-size)',
                                                lineHeight: 'var(--text-xs-line-height)',
                                                color: 'var(--content-tertiary-enable)',
                                              }}
                                            >
                                              {t(vv48?.rt)} min. de lecture
                                            </span>
                                            <DS.CardActions show={v.cardShow} />
                                          </div>
                                        </div>
                                      </Fragment>
                                    ))}
                                    <div className="lt-notitle">
                                      <DS.Section variant="sciences" mobile={v.mob} items={v.vb?.sciences?.rest} />
                                    </div>
                                  </div>
                                  {(v.vb?.sciences?.list || []).map((vv49, i49) => (
                                    <Fragment key={i49}>
                                      <div
                                        data-gif={vv49?.key}
                                        role="link"
                                        tabIndex="0"
                                        onClick={vv49?.read}
                                        aria-label={vv49?.vtitle}
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '10px',
                                          cursor: 'pointer',
                                          borderTop: '1px solid var(--border-secondary-enable)',
                                          paddingTop: '16px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                          <div
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '8px',
                                            }}
                                          >
                                            <h3
                                              style={{
                                                margin: '0',
                                                fontFamily: 'var(--font-heading)',
                                                fontWeight: '500',
                                                fontSize: 'var(--text-heading-4-font-size)',
                                                lineHeight: 'var(--text-heading-4-line-height)',
                                                color: 'var(--content-base-enable)',
                                                textWrap: 'pretty',
                                              }}
                                            >
                                              {t(vv49?.vtitle)}
                                            </h3>
                                          </div>
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              flex: 'none',
                                              width: '122px',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv49?.fx)}`}>
                                              <img src={vv49?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv49?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv49?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              lineHeight: 'var(--text-xs-line-height)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            {t(vv49?.rt)} min. de lecture
                                          </span>
                                          <DS.CardActions show={v.cardShow} />
                                        </div>
                                      </div>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.tabHome ? (
                                <>
                                  {(v.dh?.t_sciences || []).map((sx50, i50) => (
                                    <Fragment key={i50}>
                                      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <DS.Title label="Sciences" linkLabel="Voir plus" showLink={v.yes} />
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)',
                                            gap: '24px',
                                            alignItems: 'start',
                                          }}
                                        >
                                          <div>
                                            {(sx50?.big || []).map((it51, i51) => (
                                              <Fragment key={i51}>
                                                <div
                                                  data-gif={it51?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it51?.read}
                                                  aria-label={it51?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it51?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it51?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it51?.fx)}`}>
                                                          <img
                                                            src={it51?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it51?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it51?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it51?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it51?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it51?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it51?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it51?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it51?.title)}
                                                  </h3>
                                                  {it51?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it51?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it51?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '20px',
                                              paddingLeft: '24px',
                                              borderLeft: '1px solid var(--border-secondary-enable)',
                                            }}
                                          >
                                            {(sx50?.side || []).map((it52, i52) => (
                                              <Fragment key={i52}>
                                                <div
                                                  data-gif={it52?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it52?.read}
                                                  aria-label={it52?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it52?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it52?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it52?.fx)}`}>
                                                          <img
                                                            src={it52?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it52?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it52?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it52?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it52?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it52?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it52?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it52?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it52?.title)}
                                                  </h3>
                                                  {it52?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it52?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it52?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                        {sx50?.hasMore ? (
                                          <>
                                            <div
                                              style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
                                                gap: '24px',
                                                paddingTop: '16px',
                                                borderTop: '1px solid var(--border-secondary-enable)',
                                              }}
                                            >
                                              {(sx50?.more || []).map((it53, i53) => (
                                                <Fragment key={i53}>
                                                  <div
                                                    data-gif={it53?.key}
                                                    role="link"
                                                    tabIndex="0"
                                                    onClick={it53?.read}
                                                    aria-label={it53?.title}
                                                    className=""
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '8px',
                                                      cursor: 'pointer',
                                                      minWidth: '0',
                                                    }}
                                                  >
                                                    {it53?.isVid ? (
                                                      <>
                                                        <div
                                                          className="lt-gifbox"
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it53?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-static-dark-raised)',
                                                          }}
                                                        >
                                                          <div className={`lt-mont ${s(it53?.fx)}`}>
                                                            <img
                                                              src={it53?.s1}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m1"
                                                            />
                                                            <img
                                                              src={it53?.s2}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m2"
                                                            />
                                                            <img
                                                              src={it53?.s3}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m3"
                                                            />
                                                            <span className="lt-fxl" aria-hidden="true" />
                                                          </div>
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    {it53?.isImg ? (
                                                      <>
                                                        <div
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it53?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-secondary-enable)',
                                                          }}
                                                        >
                                                          <img
                                                            src={it53?.img}
                                                            alt=""
                                                            draggable="false"
                                                            style={{
                                                              position: 'absolute',
                                                              inset: '0',
                                                              width: '100%',
                                                              height: '100%',
                                                              objectFit: 'cover',
                                                            }}
                                                          />
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    <h3
                                                      style={{
                                                        margin: '0',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: '500',
                                                        fontSize: `${s(it53?.fs)}`,
                                                        lineHeight: '1.2',
                                                        color: 'var(--content-base-enable)',
                                                        textWrap: 'pretty',
                                                      }}
                                                    >
                                                      {it53?.live ? (
                                                        <>
                                                          <span style={{ color: 'var(--content-primary-enable)' }}>
                                                            ● En direct –{' '}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      {t(it53?.title)}
                                                    </h3>
                                                    {it53?.hasChapo ? (
                                                      <>
                                                        <p
                                                          style={{
                                                            margin: '0',
                                                            fontFamily: 'var(--font-sans)',
                                                            fontSize: 'var(--text-sm-font-size)',
                                                            lineHeight: 'var(--text-sm-line-height)',
                                                            color: 'var(--content-secondary-enable)',
                                                          }}
                                                        >
                                                          {t(it53?.chapo)}
                                                        </p>
                                                      </>
                                                    ) : null}
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: 'var(--text-xs-font-size)',
                                                        lineHeight: 'var(--text-xs-line-height)',
                                                        color: 'var(--content-tertiary-enable)',
                                                      }}
                                                    >
                                                      {t(it53?.meta)}
                                                    </span>
                                                  </div>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </>
                                        ) : null}
                                      </section>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.notTabHome ? (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <DS.Title label="Culture" linkLabel="Voir plus" showLink={v.yes} />
                                    {(v.vb?.culture?.leads || []).map((vv54, i54) => (
                                      <Fragment key={i54}>
                                        <div
                                          className="lt-lead"
                                          data-gif={vv54?.key}
                                          role="link"
                                          tabIndex="0"
                                          onClick={vv54?.read}
                                          aria-label={vv54?.vtitle}
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '10px',
                                            cursor: 'pointer',
                                            borderBottom: '1px solid var(--border-secondary-enable)',
                                            paddingBottom: '16px',
                                          }}
                                        >
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              width: '100%',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv54?.fx)}`}>
                                              <img src={vv54?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv54?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv54?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                          <h3
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-heading)',
                                              fontWeight: '500',
                                              fontSize: 'var(--text-heading-2-font-size)',
                                              lineHeight: 'var(--text-heading-2-line-height)',
                                              color: 'var(--content-base-enable)',
                                              textWrap: 'pretty',
                                            }}
                                          >
                                            {t(vv54?.vtitle)}
                                          </h3>
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                              gap: '8px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: 'var(--text-xs-font-size)',
                                                lineHeight: 'var(--text-xs-line-height)',
                                                color: 'var(--content-tertiary-enable)',
                                              }}
                                            >
                                              {t(vv54?.rt)} min. de lecture
                                            </span>
                                            <DS.CardActions show={v.cardShow} />
                                          </div>
                                        </div>
                                      </Fragment>
                                    ))}
                                    <div className="lt-notitle">
                                      <DS.Section variant="culture" mobile={v.mob} items={v.vb?.culture?.rest} />
                                    </div>
                                  </div>
                                  {(v.vb?.culture?.list || []).map((vv55, i55) => (
                                    <Fragment key={i55}>
                                      <div
                                        data-gif={vv55?.key}
                                        role="link"
                                        tabIndex="0"
                                        onClick={vv55?.read}
                                        aria-label={vv55?.vtitle}
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '10px',
                                          cursor: 'pointer',
                                          borderTop: '1px solid var(--border-secondary-enable)',
                                          paddingTop: '16px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                          <div
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '8px',
                                            }}
                                          >
                                            <h3
                                              style={{
                                                margin: '0',
                                                fontFamily: 'var(--font-heading)',
                                                fontWeight: '500',
                                                fontSize: 'var(--text-heading-4-font-size)',
                                                lineHeight: 'var(--text-heading-4-line-height)',
                                                color: 'var(--content-base-enable)',
                                                textWrap: 'pretty',
                                              }}
                                            >
                                              {t(vv55?.vtitle)}
                                            </h3>
                                          </div>
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              flex: 'none',
                                              width: '122px',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv55?.fx)}`}>
                                              <img src={vv55?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv55?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv55?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              lineHeight: 'var(--text-xs-line-height)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            {t(vv55?.rt)} min. de lecture
                                          </span>
                                          <DS.CardActions show={v.cardShow} />
                                        </div>
                                      </div>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.tabHome ? (
                                <>
                                  {(v.dh?.t_culture || []).map((sx56, i56) => (
                                    <Fragment key={i56}>
                                      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <DS.Title label="Culture" linkLabel="Voir plus" showLink={v.yes} />
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)',
                                            gap: '24px',
                                            alignItems: 'start',
                                          }}
                                        >
                                          <div>
                                            {(sx56?.big || []).map((it57, i57) => (
                                              <Fragment key={i57}>
                                                <div
                                                  data-gif={it57?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it57?.read}
                                                  aria-label={it57?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it57?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it57?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it57?.fx)}`}>
                                                          <img
                                                            src={it57?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it57?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it57?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it57?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it57?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it57?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it57?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it57?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it57?.title)}
                                                  </h3>
                                                  {it57?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it57?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it57?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '20px',
                                              paddingLeft: '24px',
                                              borderLeft: '1px solid var(--border-secondary-enable)',
                                            }}
                                          >
                                            {(sx56?.side || []).map((it58, i58) => (
                                              <Fragment key={i58}>
                                                <div
                                                  data-gif={it58?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it58?.read}
                                                  aria-label={it58?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it58?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it58?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it58?.fx)}`}>
                                                          <img
                                                            src={it58?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it58?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it58?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it58?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it58?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it58?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it58?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it58?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it58?.title)}
                                                  </h3>
                                                  {it58?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it58?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it58?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                        {sx56?.hasMore ? (
                                          <>
                                            <div
                                              style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
                                                gap: '24px',
                                                paddingTop: '16px',
                                                borderTop: '1px solid var(--border-secondary-enable)',
                                              }}
                                            >
                                              {(sx56?.more || []).map((it59, i59) => (
                                                <Fragment key={i59}>
                                                  <div
                                                    data-gif={it59?.key}
                                                    role="link"
                                                    tabIndex="0"
                                                    onClick={it59?.read}
                                                    aria-label={it59?.title}
                                                    className=""
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '8px',
                                                      cursor: 'pointer',
                                                      minWidth: '0',
                                                    }}
                                                  >
                                                    {it59?.isVid ? (
                                                      <>
                                                        <div
                                                          className="lt-gifbox"
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it59?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-static-dark-raised)',
                                                          }}
                                                        >
                                                          <div className={`lt-mont ${s(it59?.fx)}`}>
                                                            <img
                                                              src={it59?.s1}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m1"
                                                            />
                                                            <img
                                                              src={it59?.s2}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m2"
                                                            />
                                                            <img
                                                              src={it59?.s3}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m3"
                                                            />
                                                            <span className="lt-fxl" aria-hidden="true" />
                                                          </div>
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    {it59?.isImg ? (
                                                      <>
                                                        <div
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it59?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-secondary-enable)',
                                                          }}
                                                        >
                                                          <img
                                                            src={it59?.img}
                                                            alt=""
                                                            draggable="false"
                                                            style={{
                                                              position: 'absolute',
                                                              inset: '0',
                                                              width: '100%',
                                                              height: '100%',
                                                              objectFit: 'cover',
                                                            }}
                                                          />
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    <h3
                                                      style={{
                                                        margin: '0',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: '500',
                                                        fontSize: `${s(it59?.fs)}`,
                                                        lineHeight: '1.2',
                                                        color: 'var(--content-base-enable)',
                                                        textWrap: 'pretty',
                                                      }}
                                                    >
                                                      {it59?.live ? (
                                                        <>
                                                          <span style={{ color: 'var(--content-primary-enable)' }}>
                                                            ● En direct –{' '}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      {t(it59?.title)}
                                                    </h3>
                                                    {it59?.hasChapo ? (
                                                      <>
                                                        <p
                                                          style={{
                                                            margin: '0',
                                                            fontFamily: 'var(--font-sans)',
                                                            fontSize: 'var(--text-sm-font-size)',
                                                            lineHeight: 'var(--text-sm-line-height)',
                                                            color: 'var(--content-secondary-enable)',
                                                          }}
                                                        >
                                                          {t(it59?.chapo)}
                                                        </p>
                                                      </>
                                                    ) : null}
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: 'var(--text-xs-font-size)',
                                                        lineHeight: 'var(--text-xs-line-height)',
                                                        color: 'var(--content-tertiary-enable)',
                                                      }}
                                                    >
                                                      {t(it59?.meta)}
                                                    </span>
                                                  </div>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </>
                                        ) : null}
                                      </section>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              <DS.Section variant="podcastsRail" />
                              {v.notTabHome ? (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <DS.Title label="Sport" linkLabel="Voir plus" showLink={v.yes} />
                                    {(v.vb?.sport?.leads || []).map((vv60, i60) => (
                                      <Fragment key={i60}>
                                        <div
                                          className="lt-lead"
                                          data-gif={vv60?.key}
                                          role="link"
                                          tabIndex="0"
                                          onClick={vv60?.read}
                                          aria-label={vv60?.vtitle}
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '10px',
                                            cursor: 'pointer',
                                            borderBottom: '1px solid var(--border-secondary-enable)',
                                            paddingBottom: '16px',
                                          }}
                                        >
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              width: '100%',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv60?.fx)}`}>
                                              <img src={vv60?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv60?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv60?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                          <h3
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-heading)',
                                              fontWeight: '500',
                                              fontSize: 'var(--text-heading-2-font-size)',
                                              lineHeight: 'var(--text-heading-2-line-height)',
                                              color: 'var(--content-base-enable)',
                                              textWrap: 'pretty',
                                            }}
                                          >
                                            {t(vv60?.vtitle)}
                                          </h3>
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                              gap: '8px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: 'var(--text-xs-font-size)',
                                                lineHeight: 'var(--text-xs-line-height)',
                                                color: 'var(--content-tertiary-enable)',
                                              }}
                                            >
                                              {t(vv60?.rt)} min. de lecture
                                            </span>
                                            <DS.CardActions show={v.cardShow} />
                                          </div>
                                        </div>
                                      </Fragment>
                                    ))}
                                    <div className="lt-notitle">
                                      <DS.Section variant="sport" mobile={v.mob} items={v.vb?.sport?.rest} />
                                    </div>
                                  </div>
                                  {(v.vb?.sport?.list || []).map((vv61, i61) => (
                                    <Fragment key={i61}>
                                      <div
                                        data-gif={vv61?.key}
                                        role="link"
                                        tabIndex="0"
                                        onClick={vv61?.read}
                                        aria-label={vv61?.vtitle}
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '10px',
                                          cursor: 'pointer',
                                          borderTop: '1px solid var(--border-secondary-enable)',
                                          paddingTop: '16px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                          <div
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '8px',
                                            }}
                                          >
                                            <h3
                                              style={{
                                                margin: '0',
                                                fontFamily: 'var(--font-heading)',
                                                fontWeight: '500',
                                                fontSize: 'var(--text-heading-4-font-size)',
                                                lineHeight: 'var(--text-heading-4-line-height)',
                                                color: 'var(--content-base-enable)',
                                                textWrap: 'pretty',
                                              }}
                                            >
                                              {t(vv61?.vtitle)}
                                            </h3>
                                          </div>
                                          <div
                                            className="lt-gifbox"
                                            style={{
                                              position: 'relative',
                                              flex: 'none',
                                              width: '122px',
                                              aspectRatio: '16 / 9',
                                              overflow: 'hidden',
                                              background: 'var(--background-static-dark-raised)',
                                            }}
                                          >
                                            <div className={`lt-mont ${s(vv61?.fx)}`}>
                                              <img src={vv61?.s1} alt="" draggable="false" className="lt-m1" />
                                              <img src={vv61?.s2} alt="" draggable="false" className="lt-m2" />
                                              <img src={vv61?.s3} alt="" draggable="false" className="lt-m3" />
                                              <span className="lt-fxl" aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              lineHeight: 'var(--text-xs-line-height)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            {t(vv61?.rt)} min. de lecture
                                          </span>
                                          <DS.CardActions show={v.cardShow} />
                                        </div>
                                      </div>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                              {v.tabHome ? (
                                <>
                                  {(v.dh?.t_sport || []).map((sx62, i62) => (
                                    <Fragment key={i62}>
                                      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <DS.Title label="Sport" linkLabel="Voir plus" showLink={v.yes} />
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)',
                                            gap: '24px',
                                            alignItems: 'start',
                                          }}
                                        >
                                          <div>
                                            {(sx62?.big || []).map((it63, i63) => (
                                              <Fragment key={i63}>
                                                <div
                                                  data-gif={it63?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it63?.read}
                                                  aria-label={it63?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it63?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it63?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it63?.fx)}`}>
                                                          <img
                                                            src={it63?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it63?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it63?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it63?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it63?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it63?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it63?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it63?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it63?.title)}
                                                  </h3>
                                                  {it63?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it63?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it63?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '20px',
                                              paddingLeft: '24px',
                                              borderLeft: '1px solid var(--border-secondary-enable)',
                                            }}
                                          >
                                            {(sx62?.side || []).map((it64, i64) => (
                                              <Fragment key={i64}>
                                                <div
                                                  data-gif={it64?.key}
                                                  role="link"
                                                  tabIndex="0"
                                                  onClick={it64?.read}
                                                  aria-label={it64?.title}
                                                  className=""
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px',
                                                    cursor: 'pointer',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {it64?.isVid ? (
                                                    <>
                                                      <div
                                                        className="lt-gifbox"
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it64?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-static-dark-raised)',
                                                        }}
                                                      >
                                                        <div className={`lt-mont ${s(it64?.fx)}`}>
                                                          <img
                                                            src={it64?.s1}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m1"
                                                          />
                                                          <img
                                                            src={it64?.s2}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m2"
                                                          />
                                                          <img
                                                            src={it64?.s3}
                                                            alt=""
                                                            draggable="false"
                                                            className="lt-m3"
                                                          />
                                                          <span className="lt-fxl" aria-hidden="true" />
                                                        </div>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {it64?.isImg ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          position: 'relative',
                                                          width: '100%',
                                                          aspectRatio: `${s(it64?.ar)}`,
                                                          overflow: 'hidden',
                                                          background: 'var(--background-secondary-enable)',
                                                        }}
                                                      >
                                                        <img
                                                          src={it64?.img}
                                                          alt=""
                                                          draggable="false"
                                                          style={{
                                                            position: 'absolute',
                                                            inset: '0',
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                          }}
                                                        />
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  <h3
                                                    style={{
                                                      margin: '0',
                                                      fontFamily: 'var(--font-heading)',
                                                      fontWeight: '500',
                                                      fontSize: `${s(it64?.fs)}`,
                                                      lineHeight: '1.2',
                                                      color: 'var(--content-base-enable)',
                                                      textWrap: 'pretty',
                                                    }}
                                                  >
                                                    {it64?.live ? (
                                                      <>
                                                        <span style={{ color: 'var(--content-primary-enable)' }}>
                                                          ● En direct –{' '}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {t(it64?.title)}
                                                  </h3>
                                                  {it64?.hasChapo ? (
                                                    <>
                                                      <p
                                                        style={{
                                                          margin: '0',
                                                          fontFamily: 'var(--font-sans)',
                                                          fontSize: 'var(--text-sm-font-size)',
                                                          lineHeight: 'var(--text-sm-line-height)',
                                                          color: 'var(--content-secondary-enable)',
                                                        }}
                                                      >
                                                        {t(it64?.chapo)}
                                                      </p>
                                                    </>
                                                  ) : null}
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      lineHeight: 'var(--text-xs-line-height)',
                                                      color: 'var(--content-tertiary-enable)',
                                                    }}
                                                  >
                                                    {t(it64?.meta)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                        {sx62?.hasMore ? (
                                          <>
                                            <div
                                              style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
                                                gap: '24px',
                                                paddingTop: '16px',
                                                borderTop: '1px solid var(--border-secondary-enable)',
                                              }}
                                            >
                                              {(sx62?.more || []).map((it65, i65) => (
                                                <Fragment key={i65}>
                                                  <div
                                                    data-gif={it65?.key}
                                                    role="link"
                                                    tabIndex="0"
                                                    onClick={it65?.read}
                                                    aria-label={it65?.title}
                                                    className=""
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '8px',
                                                      cursor: 'pointer',
                                                      minWidth: '0',
                                                    }}
                                                  >
                                                    {it65?.isVid ? (
                                                      <>
                                                        <div
                                                          className="lt-gifbox"
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it65?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-static-dark-raised)',
                                                          }}
                                                        >
                                                          <div className={`lt-mont ${s(it65?.fx)}`}>
                                                            <img
                                                              src={it65?.s1}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m1"
                                                            />
                                                            <img
                                                              src={it65?.s2}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m2"
                                                            />
                                                            <img
                                                              src={it65?.s3}
                                                              alt=""
                                                              draggable="false"
                                                              className="lt-m3"
                                                            />
                                                            <span className="lt-fxl" aria-hidden="true" />
                                                          </div>
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    {it65?.isImg ? (
                                                      <>
                                                        <div
                                                          style={{
                                                            position: 'relative',
                                                            width: '100%',
                                                            aspectRatio: `${s(it65?.ar)}`,
                                                            overflow: 'hidden',
                                                            background: 'var(--background-secondary-enable)',
                                                          }}
                                                        >
                                                          <img
                                                            src={it65?.img}
                                                            alt=""
                                                            draggable="false"
                                                            style={{
                                                              position: 'absolute',
                                                              inset: '0',
                                                              width: '100%',
                                                              height: '100%',
                                                              objectFit: 'cover',
                                                            }}
                                                          />
                                                        </div>
                                                      </>
                                                    ) : null}
                                                    <h3
                                                      style={{
                                                        margin: '0',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: '500',
                                                        fontSize: `${s(it65?.fs)}`,
                                                        lineHeight: '1.2',
                                                        color: 'var(--content-base-enable)',
                                                        textWrap: 'pretty',
                                                      }}
                                                    >
                                                      {it65?.live ? (
                                                        <>
                                                          <span style={{ color: 'var(--content-primary-enable)' }}>
                                                            ● En direct –{' '}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      {t(it65?.title)}
                                                    </h3>
                                                    {it65?.hasChapo ? (
                                                      <>
                                                        <p
                                                          style={{
                                                            margin: '0',
                                                            fontFamily: 'var(--font-sans)',
                                                            fontSize: 'var(--text-sm-font-size)',
                                                            lineHeight: 'var(--text-sm-line-height)',
                                                            color: 'var(--content-secondary-enable)',
                                                          }}
                                                        >
                                                          {t(it65?.chapo)}
                                                        </p>
                                                      </>
                                                    ) : null}
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: 'var(--text-xs-font-size)',
                                                        lineHeight: 'var(--text-xs-line-height)',
                                                        color: 'var(--content-tertiary-enable)',
                                                      }}
                                                    >
                                                      {t(it65?.meta)}
                                                    </span>
                                                  </div>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </>
                                        ) : null}
                                      </section>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                            </>
                          ) : null}
                          {(v.ovs || []).map((o66, i66) => (
                            <Fragment key={i66}>
                              <div
                                style={{
                                  position: 'absolute',
                                  zIndex: '2',
                                  left: `${s(o66?.x)}px`,
                                  top: `${s(o66?.y)}px`,
                                  width: `${s(o66?.w)}px`,
                                  height: `${s(o66?.h)}px`,
                                  overflow: 'hidden',
                                  borderRadius: '2px',
                                  background: `${s(o66?.bg)}`,
                                  pointerEvents: `${s(o66?.pe)}`,
                                }}
                              >
                                {o66?.full ? (
                                  <>
                                    <div
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        transform: `${s(o66?.shot)}`,
                                        transformOrigin: `${s(o66?.origin)}`,
                                      }}
                                    >
                                      <div className={o66?.drift} style={{ position: 'absolute', inset: '0' }}>
                                        <img
                                          data-ov="1"
                                          src={o66?.img}
                                          alt=""
                                          style={{
                                            position: 'absolute',
                                            inset: '0',
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            filter: `${s(o66?.grade)}`,
                                          }}
                                        />
                                      </div>
                                    </div>
                                    {o66?.playing ? (
                                      <>
                                        <div
                                          aria-hidden="true"
                                          className={o66?.cut}
                                          style={{
                                            position: 'absolute',
                                            inset: '0',
                                            background: 'var(--content-static-light)',
                                            pointerEvents: 'none',
                                          }}
                                        />
                                      </>
                                    ) : null}
                                    <div
                                      aria-hidden="true"
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        background:
                                          'linear-gradient(180deg, transparent 45%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                      }}
                                    />
                                    <button
                                      onClick={o66?.open}
                                      aria-label={o66?.aria}
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        border: '0',
                                        background: 'transparent',
                                        cursor: 'pointer',
                                      }}
                                    />
                                  </>
                                ) : null}
                                {o66?.vert ? (
                                  <>
                                    <div
                                      data-hvmedia="1"
                                      aria-hidden="true"
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        pointerEvents: 'none',
                                        overflow: 'hidden',
                                        borderRadius: '4px',
                                        background: 'var(--background-static-dark-raised)',
                                      }}
                                    >
                                      <img
                                        src={o66?.vposter}
                                        alt=""
                                        draggable="false"
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          width: '100%',
                                          height: '100%',
                                          objectFit: 'cover',
                                        }}
                                      />
                                      <video
                                        data-hv="top"
                                        src={o66?.vclip}
                                        muted
                                        loop
                                        playsInline
                                        preload="metadata"
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          width: '100%',
                                          height: '100%',
                                          objectFit: 'cover',
                                          pointerEvents: 'none',
                                        }}
                                      />
                                      <div
                                        aria-hidden="true"
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          background:
                                            'linear-gradient(180deg, transparent 40%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                          pointerEvents: 'none',
                                        }}
                                      />
                                      {o66?.showDur ? (
                                        <>
                                          <span
                                            style={{
                                              position: 'absolute',
                                              left: '10px',
                                              top: '10px',
                                              height: '24px',
                                              padding: '0 8px 0 4px',
                                              borderRadius: '9999px',
                                              background: 'var(--background-scrim)',
                                              color: 'var(--content-static-light)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              fontWeight: '600',
                                              display: 'flex',
                                              alignItems: 'center',
                                              gap: '2px',
                                            }}
                                          >
                                            <DS.Glyph name="Play" size="16" />
                                            {t(o66?.dur)}
                                          </span>
                                        </>
                                      ) : null}
                                      <div
                                        style={{
                                          position: 'absolute',
                                          left: '14px',
                                          right: '14px',
                                          bottom: '22px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '8px',
                                          color: 'var(--content-static-light)',
                                          pointerEvents: 'none',
                                        }}
                                      >
                                        {o66?.playing ? (
                                          <>
                                            <span
                                              style={{
                                                alignSelf: 'center',
                                                textAlign: 'center',
                                                padding: '3px 8px',
                                                borderRadius: '4px',
                                                background: 'var(--background-scrim)',
                                                fontSize: 'var(--text-sm-font-size)',
                                                lineHeight: 'var(--text-sm-line-height)',
                                                fontWeight: '500',
                                              }}
                                            >
                                              {t(o66?.vsub)}
                                            </span>
                                          </>
                                        ) : null}
                                        <span
                                          style={{
                                            fontSize: 'var(--text-xs-font-size)',
                                            lineHeight: 'var(--text-xs-line-height)',
                                            fontWeight: '600',
                                            letterSpacing: '.04em',
                                          }}
                                        >
                                          {t(o66?.vrub)}
                                        </span>
                                        <span
                                          style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: 'var(--text-lg-font-size)',
                                            lineHeight: 'var(--text-lg-line-height)',
                                            fontWeight: '500',
                                            textWrap: 'pretty',
                                          }}
                                        >
                                          {t(o66?.vtitle)}
                                        </span>
                                      </div>
                                      <button
                                        type="button"
                                        data-hvmute="1"
                                        aria-label="Activer le son"
                                        style={{
                                          position: 'absolute',
                                          zIndex: '3',
                                          right: '6px',
                                          top: '6px',
                                          width: '44px',
                                          height: '44px',
                                          padding: '0',
                                          border: '0',
                                          borderRadius: '9999px',
                                          background: 'transparent',
                                          color: 'var(--content-static-light)',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          cursor: 'pointer',
                                          pointerEvents: 'auto',
                                        }}
                                      >
                                        <span
                                          style={{
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '9999px',
                                            background: 'var(--background-scrim)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                          }}
                                        >
                                          <span className="hvm-off" style={{ display: 'flex' }}>
                                            <DS.Glyph name="Mute" size="18" />
                                          </span>
                                          <span className="hvm-on" style={{ display: 'flex' }}>
                                            <DS.Glyph name="Volume" size="18" />
                                          </span>
                                        </span>
                                      </button>
                                      <div
                                        data-hvprog="1"
                                        data-scrub="1"
                                        role="slider"
                                        aria-label="Progression de la vidéo"
                                        style={{
                                          position: 'absolute',
                                          zIndex: '4',
                                          left: '0',
                                          right: '0',
                                          bottom: '0',
                                          height: '32px',
                                          display: 'flex',
                                          alignItems: 'flex-end',
                                          opacity: '0',
                                          transition: 'opacity .2s',
                                          pointerEvents: 'auto',
                                        }}
                                      >
                                        <div
                                          className="lt-trk"
                                          style={{
                                            width: '100%',
                                            background:
                                              'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                          }}
                                        >
                                          <div
                                            data-fill="1"
                                            style={{
                                              height: '100%',
                                              width: '0%',
                                              background: 'var(--content-static-light)',
                                              transition: 'width .4s linear',
                                            }}
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  </>
                                ) : null}
                                {o66?.topCard ? (
                                  <>
                                    <div
                                      onClick={o66?.open}
                                      className={`lt-topvc ${s(o66?.vcCls)}`}
                                      style={{ position: 'absolute', inset: '0', cursor: 'pointer' }}
                                    >
                                      <DS.VideoCard title={o66?.vtitle} duration={o66?.dur} still={o66?.vstill} />
                                      {o66?.preview ? (
                                        <>
                                          <div
                                            data-theme="dark"
                                            style={{
                                              position: 'absolute',
                                              left: '18px',
                                              bottom: '19px',
                                              zIndex: '3',
                                              display: 'flex',
                                            }}
                                          >
                                            <DS.Button variant="secondary" size="sm" onClick={o66?.open}>
                                              Lire l’article
                                            </DS.Button>
                                          </div>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ) : null}
                                {o66?.playing ? (
                                  <>
                                    <span
                                      aria-hidden="true"
                                      style={{
                                        position: 'absolute',
                                        zIndex: '2',
                                        right: `${s(o66?.eqR)}px`,
                                        top: `${s(o66?.eqT)}px`,
                                        height: '14px',
                                        display: 'flex',
                                        alignItems: 'flex-end',
                                        gap: '2px',
                                        color: 'var(--content-static-light)',
                                        pointerEvents: 'none',
                                        filter:
                                          'drop-shadow(0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent))',
                                      }}
                                    >
                                      <span className="lt-eq" />
                                      <span className="lt-eq" style={{ animationDelay: '.2s' }} />
                                      <span className="lt-eq" style={{ animationDelay: '.4s' }} />
                                    </span>
                                  </>
                                ) : null}
                                <button
                                  onClick={v.toggleMute}
                                  aria-label={v.muteLabel}
                                  style={{
                                    position: 'absolute',
                                    zIndex: '2',
                                    pointerEvents: 'auto',
                                    right: `${s(o66?.muteR)}px`,
                                    top: `${s(o66?.muteT)}px`,
                                    width: '44px',
                                    height: '44px',
                                    border: '0',
                                    borderRadius: '9999px',
                                    background: 'transparent',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  {v.muted ? (
                                    <>
                                      <DS.Glyph name="Mute" size="20" />
                                    </>
                                  ) : null}
                                  {v.unmuted ? (
                                    <>
                                      <DS.Glyph name="Volume" size="20" />
                                    </>
                                  ) : null}
                                </button>
                                {o66?.playing ? (
                                  <>
                                    {o66?.hasSub ? (
                                      <>
                                        <span
                                          style={{
                                            position: 'absolute',
                                            left: '12px',
                                            right: '52px',
                                            bottom: '14px',
                                            textAlign: 'center',
                                            padding: '3px 8px',
                                            borderRadius: '4px',
                                            background: 'var(--background-scrim)',
                                            color: 'var(--content-static-light)',
                                            fontSize: 'var(--text-sm-font-size)',
                                            lineHeight: 'var(--text-sm-line-height)',
                                            fontWeight: '500',
                                            pointerEvents: 'none',
                                          }}
                                        >
                                          {t(o66?.sub)}
                                        </span>
                                      </>
                                    ) : null}
                                  </>
                                ) : null}
                                {o66?.pill ? (
                                  <>
                                    <span
                                      style={{
                                        position: 'absolute',
                                        zIndex: '2',
                                        left: '8px',
                                        bottom: '8px',
                                        height: '28px',
                                        padding: '0 12px 0 6px',
                                        borderRadius: '9999px',
                                        background: 'var(--background-scrim)',
                                        color: 'var(--content-static-light)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        pointerEvents: 'none',
                                      }}
                                    >
                                      <DS.Glyph name="Play" size="16" />
                                      Regarder · {t(o66?.dur)}
                                    </span>
                                  </>
                                ) : null}
                                {o66?.pausedPill ? (
                                  <>
                                    <span
                                      style={{
                                        position: 'absolute',
                                        left: '8px',
                                        bottom: '8px',
                                        height: '28px',
                                        padding: '0 10px 0 6px',
                                        borderRadius: '9999px',
                                        background: 'var(--background-scrim)',
                                        color: 'var(--content-static-light)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        fontWeight: '500',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '2px',
                                        pointerEvents: 'none',
                                      }}
                                    >
                                      <DS.Glyph name="Play" size="16" />
                                      {t(o66?.dur)}
                                    </span>
                                  </>
                                ) : null}
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      {v.notDesk ? (
                        <>
                          <div
                            className="lt-iostab"
                            style={{ position: 'absolute', left: '0', right: '0', bottom: '0', zIndex: '1' }}
                          >
                            {v.notSearching ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    padding: '10px 12px 16px',
                                  }}
                                >
                                  <div
                                    style={{
                                      position: 'relative',
                                      flex: '1',
                                      display: 'flex',
                                      alignItems: 'center',
                                      height: '62px',
                                      borderRadius: '31px',
                                      padding: '0 6px',
                                      background:
                                        'linear-gradient(color-mix(in srgb, var(--content-static-light) 50%, transparent),color-mix(in srgb, var(--content-static-light) 50%, transparent)),color-mix(in srgb, var(--background-static-dark-raised) 4%, transparent)',
                                      backdropFilter: 'blur(40px) saturate(180%)',
                                      WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                                      boxShadow:
                                        'inset 0 0 0 .5px color-mix(in srgb, var(--content-static-light) 55%, transparent), 0 8px 24px color-mix(in srgb, var(--background-static-dark-raised) 14%, transparent)',
                                    }}
                                  >
                                    <div
                                      aria-hidden="true"
                                      style={{
                                        position: 'absolute',
                                        top: '5px',
                                        height: '52px',
                                        left: `${s(v.pillL)}`,
                                        width: `${s(v.pillWc)}`,
                                        borderRadius: '26px',
                                        pointerEvents: 'none',
                                        background: 'color-mix(in srgb, var(--content-base-enable) 7%, transparent)',
                                        transition:
                                          'left .42s cubic-bezier(.22,1.5,.36,1), width .42s cubic-bezier(.22,1.5,.36,1)',
                                      }}
                                    />
                                    {(v.iosTabs || []).map((t67, i67) => (
                                      <Fragment key={i67}>
                                        <button
                                          onClick={t67?.go}
                                          aria-current={t67?.current}
                                          style={{
                                            position: 'relative',
                                            flex: '1',
                                            border: '0',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '3px',
                                            padding: '0',
                                            color: 'var(--content-base-enable)',
                                            fontFamily: 'var(--font-sans)',
                                          }}
                                        >
                                          <DS.Glyph name={t67?.icon} size="24" />
                                          <span
                                            style={{
                                              fontSize: 'var(--text-xs-font-size)',
                                              lineHeight: '1.1',
                                              fontWeight: `${s(t67?.weight)}`,
                                            }}
                                          >
                                            {t(t67?.label)}
                                          </span>
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                  <button
                                    onClick={v.startSearch}
                                    aria-label="Rechercher"
                                    style={{
                                      width: '62px',
                                      height: '62px',
                                      borderRadius: '31px',
                                      border: '0',
                                      cursor: 'pointer',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      color: 'var(--content-base-enable)',
                                      flexShrink: '0',
                                      background:
                                        'linear-gradient(color-mix(in srgb, var(--content-static-light) 50%, transparent),color-mix(in srgb, var(--content-static-light) 50%, transparent)),color-mix(in srgb, var(--background-static-dark-raised) 4%, transparent)',
                                      backdropFilter: 'blur(40px) saturate(180%)',
                                      WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                                      boxShadow:
                                        'inset 0 0 0 .5px color-mix(in srgb, var(--content-static-light) 55%, transparent), 0 8px 24px color-mix(in srgb, var(--background-static-dark-raised) 14%, transparent)',
                                    }}
                                  >
                                    <DS.Glyph name="Search" size="24" />
                                  </button>
                                </div>
                              </>
                            ) : null}
                            {v.searching ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    padding: '10px 12px 16px',
                                  }}
                                >
                                  <button
                                    onClick={v.stopSearch}
                                    aria-label="À la Une"
                                    style={{
                                      width: '62px',
                                      height: '62px',
                                      borderRadius: '31px',
                                      border: '0',
                                      cursor: 'pointer',
                                      flexShrink: '0',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      color: 'var(--content-base-enable)',
                                      background:
                                        'linear-gradient(color-mix(in srgb, var(--content-static-light) 50%, transparent),color-mix(in srgb, var(--content-static-light) 50%, transparent)),color-mix(in srgb, var(--background-static-dark-raised) 4%, transparent)',
                                      backdropFilter: 'blur(40px) saturate(180%)',
                                      WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                                      boxShadow:
                                        'inset 0 0 0 .5px color-mix(in srgb, var(--content-static-light) 55%, transparent), 0 8px 24px color-mix(in srgb, var(--background-static-dark-raised) 14%, transparent)',
                                    }}
                                  >
                                    <DS.Glyph name="Home" size="24" />
                                  </button>
                                  <div
                                    style={{
                                      flex: '1',
                                      height: '62px',
                                      borderRadius: '31px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      padding: '0 22px',
                                      color: 'var(--content-secondary-enable)',
                                      background:
                                        'linear-gradient(color-mix(in srgb, var(--content-static-light) 50%, transparent),color-mix(in srgb, var(--content-static-light) 50%, transparent)),color-mix(in srgb, var(--background-static-dark-raised) 4%, transparent)',
                                      backdropFilter: 'blur(40px) saturate(180%)',
                                      WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                                      boxShadow:
                                        'inset 0 0 0 .5px color-mix(in srgb, var(--content-static-light) 55%, transparent), 0 8px 24px color-mix(in srgb, var(--background-static-dark-raised) 14%, transparent)',
                                    }}
                                  >
                                    <DS.Glyph name="Search" size="21" />
                                    <span
                                      style={{
                                        fontSize: 'var(--text-md-font-size)',
                                        color: 'var(--content-secondary-enable)',
                                      }}
                                    >
                                      Rechercher un article
                                    </span>
                                  </div>
                                </div>
                              </>
                            ) : null}
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isArticle ? (
                  <>
                    <div
                      data-artroot="1"
                      className={v.articleAnim}
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '45',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'var(--background-base-enable)',
                      }}
                    >
                      <div
                        style={{
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          scrollbarWidth: 'none',
                          paddingTop: `${s(v.artPadTop)}px`,
                          background: `${s(v.artPageBg)}`,
                        }}
                      >
                        {v.isDeskDev ? (
                          <>
                            <div
                              style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '1040px',
                                margin: '0 auto',
                                padding: '0 0 72px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '20px',
                              }}
                            >
                              <div
                                style={{
                                  width: '100%',
                                  maxWidth: '620px',
                                  margin: '0 auto',
                                  paddingTop: '24px',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '14px',
                                }}
                              >
                                <nav
                                  aria-label="Fil d’Ariane"
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-xs-font-size)',
                                    color: 'var(--content-primary-enable)',
                                  }}
                                >
                                  <a
                                    href="#"
                                    onClick={v.closeArticle}
                                    style={{ color: 'inherit', textDecoration: 'none' }}
                                  >
                                    Accueil
                                  </a>
                                  <DS.Glyph name="ChevronRight" size="12" />
                                  <span>{t(v.artRub)}</span>
                                </nav>
                                <h1
                                  style={{
                                    margin: '0',
                                    fontFamily: 'var(--text-heading-1-font-family)',
                                    fontSize: 'var(--text-heading-1-font-size)',
                                    lineHeight: 'var(--text-heading-1-line-height)',
                                    letterSpacing: 'var(--text-heading-1-letter-spacing)',
                                    fontWeight: 'var(--font-weight-medium)',
                                    color: 'var(--content-base-enable)',
                                    textWrap: 'pretty',
                                  }}
                                >
                                  {t(v.art?.title)}
                                </h1>
                                <p
                                  style={{
                                    margin: '0',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-md-font-size)',
                                    lineHeight: 'var(--text-md-line-height)',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                >
                                  {t(v.art?.chapo)}
                                </p>
                              </div>
                              <figure style={{ width: '100%', maxWidth: '780px', margin: '8px auto 0' }}>
                                <div
                                  style={{
                                    position: 'relative',
                                    aspectRatio: '16 / 9',
                                    overflow: 'hidden',
                                    background: 'var(--background-static-dark-raised)',
                                  }}
                                >
                                  <div className={`lt-mont ${s(v.artFx)}`}>
                                    <img src={v.artS1} alt="" className="lt-m1" />
                                    <img src={v.artS2} alt="" className="lt-m2" />
                                    <img src={v.artS3} alt="" className="lt-m3" />
                                    <span className="lt-fxl" aria-hidden="true" />
                                  </div>
                                </div>
                                <figcaption
                                  style={{
                                    marginTop: '6px',
                                    textAlign: 'right',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-xs-font-size)',
                                    lineHeight: 'var(--text-xs-line-height)',
                                    color: 'var(--content-tertiary-enable)',
                                  }}
                                >
                                  Image d’illustration du prototype. — © Le Temps
                                </figcaption>
                              </figure>
                              <div
                                style={{
                                  width: '100%',
                                  maxWidth: '620px',
                                  margin: '0 auto',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '12px',
                                }}
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    fontFamily: 'var(--font-sans)',
                                  }}
                                >
                                  <span
                                    style={{
                                      width: '32px',
                                      height: '32px',
                                      borderRadius: '50%',
                                      background: 'var(--background-secondary-enable)',
                                      color: 'var(--content-secondary-enable)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      fontWeight: '600',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}
                                  >
                                    LT
                                  </span>
                                  <span
                                    style={{
                                      fontSize: 'var(--text-sm-font-size)',
                                      fontWeight: '600',
                                      color: 'var(--content-base-enable)',
                                    }}
                                  >
                                    Le Temps
                                  </span>
                                </div>
                                <span
                                  style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-xs-font-size)',
                                    lineHeight: 'var(--text-xs-line-height)',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                >
                                  {t(v.art?.published)}
                                  <br />
                                  {t(v.art?.readTime)}
                                </span>
                                <div
                                  style={{
                                    display: 'flex',
                                    gap: '20px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-sm-font-size)',
                                    fontWeight: '600',
                                  }}
                                >
                                  <a
                                    href="#"
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '6px',
                                      color: 'var(--content-primary-enable)',
                                      textDecoration: 'underline',
                                      textUnderlineOffset: '3px',
                                    }}
                                  >
                                    <DS.Glyph name="Share" size="16" />
                                    Partager
                                  </a>
                                  <a
                                    href="#"
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '6px',
                                      color: 'var(--content-primary-enable)',
                                      textDecoration: 'underline',
                                      textUnderlineOffset: '3px',
                                    }}
                                  >
                                    <DS.Glyph name="Save" size="16" />
                                    Lire plus tard
                                  </a>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '14px',
                                    padding: '12px 16px',
                                    borderRadius: '4px',
                                    background: 'var(--background-primary-enable)',
                                    color: 'var(--content-static-light)',
                                    fontFamily: 'var(--font-sans)',
                                  }}
                                >
                                  <button
                                    aria-label="Écouter l’article"
                                    style={{
                                      flex: 'none',
                                      width: '40px',
                                      height: '40px',
                                      border: '0',
                                      borderRadius: '50%',
                                      background: 'var(--content-static-light)',
                                      color: 'var(--background-primary-enable)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    <DS.Glyph name="Play" size="20" />
                                  </button>
                                  <div
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '6px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: 'var(--text-xs-font-size)',
                                        fontWeight: '600',
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                      }}
                                    >
                                      Écouter l’article · voix de synthèse
                                    </span>
                                    <span
                                      style={{
                                        display: 'block',
                                        height: '3px',
                                        borderRadius: '2px',
                                        background: 'color-mix(in srgb, var(--content-static-light) 35%, transparent)',
                                      }}
                                    />
                                  </div>
                                  <span style={{ fontSize: 'var(--text-xs-font-size)', opacity: '.85' }}>
                                    {t(v.artAudio)}
                                  </span>
                                </div>
                              </div>
                              <div
                                style={{
                                  width: '100%',
                                  maxWidth: '620px',
                                  margin: '0 auto',
                                  fontFamily: 'var(--font-serif)',
                                  fontSize: 'var(--text-lg-font-size)',
                                  lineHeight: '1.6',
                                  color: 'var(--content-base-enable)',
                                }}
                              >
                                {(v.artBlocks || []).map((b68, i68) => (
                                  <Fragment key={i68}>
                                    {b68?.isP ? (
                                      <>
                                        <p style={{ margin: '0 0 20px' }}>{t(b68?.text)}</p>
                                      </>
                                    ) : null}
                                    {b68?.isH ? (
                                      <>
                                        <h2
                                          style={{
                                            fontFamily: 'var(--font-sans)',
                                            margin: '8px 0 12px',
                                            fontSize: 'var(--text-lg-font-size)',
                                            lineHeight: '1.3',
                                            fontWeight: '600',
                                          }}
                                        >
                                          {t(b68?.text)}
                                        </h2>
                                      </>
                                    ) : null}
                                    {b68?.isPub ? (
                                      <>
                                        <div style={{ margin: '8px 0 28px' }}>
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              gap: '10px',
                                              marginTop: '8px',
                                              marginBottom: '12px',
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              color: 'var(--content-tertiary-enable)',
                                            }}
                                          >
                                            <span
                                              style={{
                                                flex: '1',
                                                height: '1px',
                                                background: 'var(--border-secondary-enable)',
                                              }}
                                            />
                                            Publicité
                                            <span
                                              style={{
                                                flex: '1',
                                                height: '1px',
                                                background: 'var(--border-secondary-enable)',
                                              }}
                                            />
                                          </div>
                                          <div
                                            style={{
                                              height: '250px',
                                              background: 'var(--background-secondary-enable)',
                                            }}
                                          />
                                          <div
                                            style={{
                                              height: '1px',
                                              marginTop: '12px',
                                              background: 'var(--border-secondary-enable)',
                                            }}
                                          />
                                        </div>
                                      </>
                                    ) : null}
                                    {b68?.isLire ? (
                                      <>
                                        <p
                                          style={{
                                            margin: '0 0 20px',
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: 'var(--text-md-font-size)',
                                            lineHeight: '1.4',
                                            fontWeight: '600',
                                          }}
                                        >
                                          Lire aussi:
                                          <a
                                            href="#"
                                            style={{
                                              color: 'var(--content-primary-enable)',
                                              textDecoration: 'underline',
                                              textUnderlineOffset: '3px',
                                            }}
                                          >
                                            {t(b68?.text)}
                                          </a>
                                        </p>
                                      </>
                                    ) : null}
                                  </Fragment>
                                ))}
                              </div>
                              <div
                                style={{
                                  width: '100%',
                                  maxWidth: '620px',
                                  margin: '0 auto',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '16px',
                                }}
                              >
                                <div style={{ display: 'flex' }}>
                                  <span
                                    style={{
                                      height: '28px',
                                      padding: '0 12px',
                                      borderRadius: '4px',
                                      background: 'var(--background-secondary-enable)',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      fontWeight: '500',
                                      display: 'flex',
                                      alignItems: 'center',
                                    }}
                                  >
                                    {t(v.artRub)}
                                  </span>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    gap: '20px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-sm-font-size)',
                                    fontWeight: '600',
                                  }}
                                >
                                  <a
                                    href="#"
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '6px',
                                      color: 'var(--content-primary-enable)',
                                      textDecoration: 'underline',
                                      textUnderlineOffset: '3px',
                                    }}
                                  >
                                    <DS.Glyph name="Share" size="16" />
                                    Partager
                                  </a>
                                  <a
                                    href="#"
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '6px',
                                      color: 'var(--content-primary-enable)',
                                      textDecoration: 'underline',
                                      textUnderlineOffset: '3px',
                                    }}
                                  >
                                    <DS.Glyph name="Save" size="16" />
                                    Lire plus tard
                                  </a>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    padding: '14px 16px',
                                    borderRadius: '4px',
                                    background: 'var(--background-primary-enable)',
                                    color: 'var(--content-static-light)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-sm-font-size)',
                                    lineHeight: 'var(--text-sm-line-height)',
                                  }}
                                >
                                  <span style={{ flex: '1' }}>
                                    Accédez à l’intégralité du Temps sur le site et l’application
                                    <strong>pour 2.–/mois</strong>– sans engagement.
                                  </span>
                                  <DS.Button variant="secondary" size="sm">
                                    J’en profite
                                  </DS.Button>
                                </div>
                              </div>
                              <div
                                style={{
                                  marginTop: '32px',
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(0,1fr) 260px',
                                  gap: '40px',
                                  alignItems: 'start',
                                }}
                              >
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                                  <section>
                                    <div style={{ marginBottom: '20px' }}>
                                      <DS.Title
                                        label="Nos lecteurs ont lu ensuite"
                                        linkLabel="Voir plus"
                                        showLink={v.no}
                                      />
                                    </div>
                                    <div
                                      style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
                                        gap: '24px 16px',
                                      }}
                                    >
                                      {(v.artNext || []).map((it69, i69) => (
                                        <Fragment key={i69}>
                                          <div
                                            role="link"
                                            tabIndex="0"
                                            onClick={it69?.read}
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '8px',
                                              cursor: 'pointer',
                                              minWidth: '0',
                                            }}
                                          >
                                            <div
                                              style={{
                                                position: 'relative',
                                                width: '100%',
                                                aspectRatio: '16 / 9',
                                                overflow: 'hidden',
                                                background: 'var(--background-secondary-enable)',
                                              }}
                                            >
                                              <img
                                                src={it69?.img}
                                                alt=""
                                                draggable="false"
                                                style={{
                                                  position: 'absolute',
                                                  inset: '0',
                                                  width: '100%',
                                                  height: '100%',
                                                  objectFit: 'cover',
                                                }}
                                              />
                                            </div>
                                            <h3
                                              style={{
                                                margin: '0',
                                                fontFamily: 'var(--font-heading)',
                                                fontWeight: '500',
                                                fontSize: 'var(--text-md-font-size)',
                                                lineHeight: '1.25',
                                                color: 'var(--content-base-enable)',
                                                textWrap: 'pretty',
                                              }}
                                            >
                                              {t(it69?.title)}
                                            </h3>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: 'var(--text-xs-font-size)',
                                                color: 'var(--content-tertiary-enable)',
                                              }}
                                            >
                                              {t(it69?.meta)}
                                            </span>
                                          </div>
                                        </Fragment>
                                      ))}
                                    </div>
                                  </section>
                                  <section
                                    data-artvids="1"
                                    style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}
                                  >
                                    <DS.Title label="Vidéos" linkLabel="Voir plus" showLink={v.yes} />
                                    <div
                                      onScroll={v.hvOnScroll}
                                      onPointerDown={v.hvDown}
                                      onPointerMove={v.hvMove}
                                      onPointerUp={v.hvUp}
                                      onPointerCancel={v.hvUp}
                                      style={{
                                        margin: '0 -16px',
                                        padding: '0 16px',
                                        display: 'flex',
                                        gap: '10px',
                                        overflowX: 'auto',
                                        scrollSnapType: 'x mandatory',
                                        cursor: 'grab',
                                        touchAction: 'pan-x pan-y',
                                        overscrollBehaviorX: 'contain',
                                        scrollPadding: '0 16px',
                                        scrollbarWidth: 'none',
                                      }}
                                    >
                                      {(v.avVids || []).map((av70, i70) => (
                                        <Fragment key={i70}>
                                          <div
                                            role="link"
                                            tabIndex="0"
                                            data-avi={av70?.i}
                                            onClick={av70?.open}
                                            aria-label={av70?.aria}
                                            style={{
                                              flex: '0 0 calc(33.333% - 7px)',
                                              scrollSnapAlign: 'start',
                                              cursor: 'pointer',
                                            }}
                                          >
                                            <div
                                              data-hvmedia="1"
                                              style={{
                                                position: 'relative',
                                                width: '100%',
                                                aspectRatio: '4 / 5',
                                                overflow: 'hidden',
                                                borderRadius: '4px',
                                                background: 'var(--background-static-dark-raised)',
                                              }}
                                            >
                                              <img
                                                src={av70?.poster}
                                                alt=""
                                                draggable="false"
                                                style={{
                                                  position: 'absolute',
                                                  inset: '0',
                                                  width: '100%',
                                                  height: '100%',
                                                  objectFit: 'cover',
                                                }}
                                              />
                                              {av70?.hasClip ? (
                                                <>
                                                  <video
                                                    data-av={av70?.i}
                                                    src={av70?.clip}
                                                    muted
                                                    loop
                                                    playsInline
                                                    preload="metadata"
                                                    style={{
                                                      position: 'absolute',
                                                      inset: '0',
                                                      width: '100%',
                                                      height: '100%',
                                                      objectFit: 'cover',
                                                      pointerEvents: 'none',
                                                    }}
                                                  />
                                                </>
                                              ) : null}
                                              <div
                                                aria-hidden="true"
                                                style={{
                                                  position: 'absolute',
                                                  inset: '0',
                                                  background:
                                                    'linear-gradient(180deg, transparent 40%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                                  pointerEvents: 'none',
                                                }}
                                              />
                                              {av70?.bigPlay ? (
                                                <>
                                                  <span
                                                    aria-hidden="true"
                                                    style={{
                                                      position: 'absolute',
                                                      zIndex: '2',
                                                      left: '50%',
                                                      top: '42%',
                                                      transform: 'translate(-50%, -50%)',
                                                      height: '52px',
                                                      padding: '0 20px 0 14px',
                                                      borderRadius: '9999px',
                                                      background:
                                                        'color-mix(in srgb, var(--background-static-dark) 72%, transparent)',
                                                      backdropFilter: 'blur(8px)',
                                                      WebkitBackdropFilter: 'blur(8px)',
                                                      color: 'var(--content-static-light)',
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: '8px',
                                                      fontFamily: 'var(--font-sans)',
                                                      fontSize: 'var(--text-md-font-size)',
                                                      fontWeight: '500',
                                                      pointerEvents: 'none',
                                                    }}
                                                  >
                                                    <DS.Glyph name="Play" size="24" />
                                                    {t(av70?.dur)}
                                                  </span>
                                                </>
                                              ) : null}
                                              {av70?.smallDur ? (
                                                <>
                                                  <span
                                                    style={{
                                                      position: 'absolute',
                                                      left: '10px',
                                                      top: '10px',
                                                      height: '24px',
                                                      padding: '0 8px 0 4px',
                                                      borderRadius: '9999px',
                                                      background: 'var(--background-scrim)',
                                                      color: 'var(--content-static-light)',
                                                      fontSize: 'var(--text-xs-font-size)',
                                                      fontWeight: '600',
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: '2px',
                                                    }}
                                                  >
                                                    <DS.Glyph name="Play" size="16" />
                                                    {t(av70?.dur)}
                                                  </span>
                                                </>
                                              ) : null}
                                              <div
                                                style={{
                                                  position: 'absolute',
                                                  left: '14px',
                                                  right: '14px',
                                                  bottom: '22px',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '8px',
                                                  color: 'var(--content-static-light)',
                                                  pointerEvents: 'none',
                                                }}
                                              >
                                                {av70?.subOn ? (
                                                  <>
                                                    <span
                                                      style={{
                                                        alignSelf: 'center',
                                                        textAlign: 'center',
                                                        padding: '3px 8px',
                                                        borderRadius: '4px',
                                                        background: 'var(--background-scrim)',
                                                        fontSize: 'var(--text-sm-font-size)',
                                                        lineHeight: 'var(--text-sm-line-height)',
                                                        fontWeight: '500',
                                                      }}
                                                    >
                                                      {t(av70?.sub)}
                                                    </span>
                                                  </>
                                                ) : null}
                                                {av70?.showTitle ? (
                                                  <>
                                                    <span
                                                      style={{
                                                        fontSize: 'var(--text-xs-font-size)',
                                                        lineHeight: 'var(--text-xs-line-height)',
                                                        fontWeight: '600',
                                                        letterSpacing: '.04em',
                                                        textTransform: 'uppercase',
                                                      }}
                                                    >
                                                      Vidéo · {t(av70?.rub)}
                                                    </span>
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-heading)',
                                                        fontSize: 'var(--text-lg-font-size)',
                                                        lineHeight: 'var(--text-lg-line-height)',
                                                        fontWeight: '500',
                                                        textWrap: 'pretty',
                                                      }}
                                                    >
                                                      {t(av70?.title)}
                                                    </span>
                                                  </>
                                                ) : null}
                                              </div>
                                              <button
                                                type="button"
                                                data-hvmute="1"
                                                aria-label="Activer le son"
                                                style={{
                                                  position: 'absolute',
                                                  zIndex: '3',
                                                  right: '6px',
                                                  top: '6px',
                                                  width: '44px',
                                                  height: '44px',
                                                  padding: '0',
                                                  border: '0',
                                                  borderRadius: '9999px',
                                                  background: 'transparent',
                                                  color: 'var(--content-static-light)',
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                  cursor: 'pointer',
                                                  pointerEvents: 'auto',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    borderRadius: '9999px',
                                                    background: 'var(--background-scrim)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                  }}
                                                >
                                                  <span className="hvm-off" style={{ display: 'flex' }}>
                                                    <DS.Glyph name="Mute" size="18" />
                                                  </span>
                                                  <span className="hvm-on" style={{ display: 'flex' }}>
                                                    <DS.Glyph name="Volume" size="18" />
                                                  </span>
                                                </span>
                                              </button>
                                              <div
                                                data-hvprog="1"
                                                data-scrub="1"
                                                role="slider"
                                                aria-label="Progression de la vidéo"
                                                style={{
                                                  position: 'absolute',
                                                  zIndex: '4',
                                                  left: '0',
                                                  right: '0',
                                                  bottom: '0',
                                                  height: '32px',
                                                  display: 'flex',
                                                  alignItems: 'flex-end',
                                                  opacity: '0',
                                                  transition: 'opacity .2s',
                                                  pointerEvents: 'auto',
                                                }}
                                              >
                                                <div
                                                  className="lt-trk"
                                                  style={{
                                                    width: '100%',
                                                    background:
                                                      'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                                  }}
                                                >
                                                  <div
                                                    data-fill="1"
                                                    style={{
                                                      height: '100%',
                                                      width: '0%',
                                                      background: 'var(--content-static-light)',
                                                      transition: 'width .4s linear',
                                                    }}
                                                  />
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </Fragment>
                                      ))}
                                    </div>
                                    <div
                                      aria-hidden="true"
                                      style={{
                                        position: 'relative',
                                        height: '4px',
                                        margin: '0 auto',
                                        width: '120px',
                                        borderRadius: '9999px',
                                        background: 'var(--border-secondary-enable)',
                                        overflow: 'hidden',
                                      }}
                                    >
                                      <div
                                        data-hvthumb="1"
                                        style={{
                                          position: 'absolute',
                                          top: '0',
                                          bottom: '0',
                                          left: `${s(v.hvBar?.left)}`,
                                          width: `${s(v.hvBar?.width)}`,
                                          borderRadius: '9999px',
                                          background: 'var(--content-base-enable)',
                                          transition: 'left .12s linear',
                                        }}
                                      />
                                    </div>
                                    <span
                                      style={{
                                        alignSelf: 'center',
                                        marginTop: '-8px',
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        lineHeight: 'var(--text-xs-line-height)',
                                        color: 'var(--content-secondary-enable)',
                                      }}
                                      data-hvlabel="1"
                                    >
                                      {t(v.hvBar?.label)}
                                    </span>
                                  </section>
                                </div>
                                <aside>
                                  <div style={{ marginBottom: '16px' }}>
                                    <DS.Title label="Articles les plus lus" linkLabel="Voir plus" showLink={v.no} />
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {(v.dh?.plus || []).map((pl71, i71) => (
                                      <Fragment key={i71}>
                                        <div
                                          role="link"
                                          tabIndex="0"
                                          onClick={pl71?.read}
                                          style={{
                                            display: 'flex',
                                            gap: '12px',
                                            alignItems: 'flex-start',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          <span
                                            style={{
                                              flex: 'none',
                                              width: '22px',
                                              paddingBottom: '2px',
                                              borderBottom: '2px solid var(--border-premium-enable)',
                                              fontFamily: 'var(--font-heading)',
                                              fontSize: 'var(--text-xl-font-size)',
                                              lineHeight: '1',
                                              textAlign: 'center',
                                              color: 'var(--content-base-enable)',
                                            }}
                                          >
                                            {t(pl71?.n)}
                                          </span>
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-heading)',
                                              fontSize: 'var(--text-sm-font-size)',
                                              lineHeight: '1.3',
                                              color: 'var(--content-base-enable)',
                                            }}
                                          >
                                            {t(pl71?.title)}
                                          </span>
                                        </div>
                                      </Fragment>
                                    ))}
                                  </div>
                                </aside>
                              </div>
                            </div>
                          </>
                        ) : null}
                        {v.notDesk ? (
                          <>
                            <div
                              style={{
                                width: '100%',
                                maxWidth: `${s(v.artMax)}`,
                                margin: '0 auto',
                                padding: `${s(v.artWrapPad)}`,
                              }}
                            >
                              {v.isDeskDev ? (
                                <>
                                  <button
                                    onClick={v.closeArticle}
                                    style={{
                                      margin: '0 0 8px',
                                      padding: '0',
                                      border: '0',
                                      background: 'transparent',
                                      color: 'var(--content-secondary-enable)',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-sm-font-size)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '4px',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    <DS.Glyph name="ChevronLeft" size="16" />
                                    Retour
                                  </button>
                                </>
                              ) : null}
                              <div
                                style={{
                                  maxWidth: `${s(v.artHeadMax)}`,
                                  padding: `${s(v.artInPad)}`,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '12px',
                                }}
                              >
                                <h1
                                  style={{
                                    margin: '0',
                                    maxWidth: `${s(v.artTxtMax)}`,
                                    fontFamily: 'var(--text-heading-1-font-family)',
                                    fontSize: 'var(--text-heading-1-font-size)',
                                    lineHeight: 'var(--text-heading-1-line-height)',
                                    letterSpacing: 'var(--text-heading-1-letter-spacing)',
                                    fontWeight: 'var(--font-weight-medium)',
                                    color: 'var(--content-base-enable)',
                                    textWrap: 'pretty',
                                  }}
                                >
                                  {t(v.art?.title)}
                                </h1>
                                <figure style={{ margin: `${s(v.artFigM)}` }}>
                                  <div
                                    style={{
                                      position: 'relative',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(v.artFx)}`}>
                                      <img src={v.artS1} alt="" className="lt-m1" />
                                      <img src={v.artS2} alt="" className="lt-m2" />
                                      <img src={v.artS3} alt="" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                </figure>
                                <p
                                  style={{
                                    margin: '0',
                                    maxWidth: `${s(v.artTxtMax)}`,
                                    fontFamily: 'var(--text-title-4-font-family)',
                                    fontSize: 'var(--text-title-4-font-size)',
                                    lineHeight: 'var(--text-title-4-line-height)',
                                    letterSpacing: 'var(--text-title-4-letter-spacing)',
                                    fontWeight: 'var(--font-weight-medium)',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                >
                                  {t(v.art?.chapo)}
                                </p>
                                <div style={{ display: 'flex' }}>
                                  <DS.Button variant="secondary" size="sm" leftIcon={v.audioIcon}>
                                    Écouter
                                  </DS.Button>
                                </div>
                                <div
                                  style={{
                                    marginTop: '8px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '16px',
                                    fontFamily: 'var(--font-sans)',
                                  }}
                                >
                                  <DS.Authors authors={v.art?.authors} roles={v.art?.location} />
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    <span>
                                      {t(v.art?.published)} / {t(v.art?.modified)}
                                    </span>
                                    <span
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        '--content-base-enable': 'var(--content-secondary-enable)',
                                      }}
                                    >
                                      <DS.Glyph name="Stopwatch" size={v.twelve} />
                                      {t(v.art?.readTime)}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
                                <div
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    maxWidth: `${s(v.artCol)}`,
                                    padding: `${s(v.artBodyPad)}`,
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: `${s(v.artBodyFs)}`,
                                    lineHeight: '1.6',
                                    color: 'var(--content-base-enable)',
                                  }}
                                >
                                  {(v.artBlocks || []).map((b72, i72) => (
                                    <Fragment key={i72}>
                                      {b72?.isP ? (
                                        <>
                                          <p style={{ margin: '0 0 20px' }}>{t(b72?.text)}</p>
                                        </>
                                      ) : null}
                                      {b72?.isH ? (
                                        <>
                                          <h2
                                            style={{
                                              fontFamily: 'var(--font-sans)',
                                              margin: '8px 0 14px',
                                              fontSize: 'var(--text-xl-font-size)',
                                              lineHeight: '1.2',
                                              fontWeight: '600',
                                              color: 'var(--content-base-enable)',
                                            }}
                                          >
                                            {t(b72?.text)}
                                          </h2>
                                        </>
                                      ) : null}
                                      {b72?.isPub ? (
                                        <>
                                          <div
                                            style={{
                                              height: '250px',
                                              margin: `${s(v.artPubM)}`,
                                              background: 'var(--background-secondary-enable)',
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'center',
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              letterSpacing: '.08em',
                                              textTransform: 'uppercase',
                                              color: 'var(--content-secondary-enable)',
                                            }}
                                          >
                                            Publicité
                                          </div>
                                        </>
                                      ) : null}
                                      {b72?.isLire ? (
                                        <>
                                          <p
                                            style={{
                                              margin: '0 0 20px',
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: 'var(--text-md-font-size)',
                                              lineHeight: '1.4',
                                              fontWeight: '600',
                                            }}
                                          >
                                            <span style={{ color: 'var(--content-base-enable)' }}>Lire aussi: </span>
                                            <a
                                              href="#"
                                              style={{
                                                color: 'var(--content-primary-enable)',
                                                fontWeight: '400',
                                                textDecoration: 'underline',
                                                textUnderlineOffset: '3px',
                                              }}
                                            >
                                              {t(b72?.text)}
                                            </a>
                                          </p>
                                        </>
                                      ) : null}
                                    </Fragment>
                                  ))}
                                </div>
                                {v.isDeskDev ? (
                                  <>
                                    <aside
                                      style={{
                                        flex: '0 0 280px',
                                        paddingTop: '24px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '28px',
                                        position: 'sticky',
                                        top: '0',
                                      }}
                                    >
                                      <div>
                                        <div style={{ marginBottom: '16px' }}>
                                          <DS.Title label="Les plus lus" linkLabel="Voir plus" showLink={v.no} />
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                          {(v.dh?.plus || []).map((pl73, i73) => (
                                            <Fragment key={i73}>
                                              <div
                                                role="link"
                                                tabIndex="0"
                                                onClick={pl73?.read}
                                                style={{
                                                  display: 'flex',
                                                  gap: '12px',
                                                  alignItems: 'flex-start',
                                                  cursor: 'pointer',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    flex: 'none',
                                                    width: '22px',
                                                    paddingBottom: '2px',
                                                    borderBottom: '2px solid var(--border-premium-enable)',
                                                    fontFamily: 'var(--font-heading)',
                                                    fontSize: 'var(--text-xl-font-size)',
                                                    lineHeight: '1',
                                                    textAlign: 'center',
                                                    color: 'var(--content-base-enable)',
                                                  }}
                                                >
                                                  {t(pl73?.n)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontFamily: 'var(--font-heading)',
                                                    fontSize: 'var(--text-sm-font-size)',
                                                    lineHeight: '1.3',
                                                    color: 'var(--content-base-enable)',
                                                  }}
                                                >
                                                  {t(pl73?.title)}
                                                </span>
                                              </div>
                                            </Fragment>
                                          ))}
                                        </div>
                                      </div>
                                      <div
                                        aria-label="Publicité"
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          alignItems: 'center',
                                          gap: '6px',
                                        }}
                                      >
                                        <span
                                          style={{
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: 'var(--text-xs-font-size)',
                                            color: 'var(--content-tertiary-enable)',
                                          }}
                                        >
                                          Publicité
                                        </span>
                                        <div
                                          style={{
                                            width: '280px',
                                            height: '280px',
                                            background: 'var(--background-secondary-enable)',
                                          }}
                                        />
                                      </div>
                                    </aside>
                                  </>
                                ) : null}
                              </div>
                              <DS.CarouselRecirculation
                                title="Pour vous"
                                variant="dark"
                                layout="carousel"
                                items={v.pourVous}
                              />
                              <DS.CarouselRecirculation
                                title="Lire aussi"
                                variant="partner"
                                layout="carousel"
                                items={v.partenaires}
                              />
                            </div>
                          </>
                        ) : null}
                        {v.notDesk ? (
                          <>
                            <div style={{ height: '84px', background: 'var(--background-secondary-enable)' }} />
                          </>
                        ) : null}
                      </div>
                      {v.notDesk ? (
                        <>
                          <div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', zIndex: '5' }}>
                            <DS.BottomNavArticleIOS connected={v.no} onClose={v.closeArticle} />
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isMosaic ? (
                  <>
                    <div
                      className={`${s(v.mosAnim)} lt-mos`}
                      data-theme={v.mosTheme}
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '45',
                        display: 'flex',
                        flexDirection: 'column',
                        background: `${s(v.mosBg)}`,
                        color: 'var(--content-base-enable)',
                      }}
                    >
                      {v.notDesk ? (
                        <>
                          <div
                            style={{
                              flex: 'none',
                              paddingTop: '54px',
                              background: 'var(--background-static-dark-raised)',
                            }}
                          >
                            <div
                              style={{ display: 'flex', alignItems: 'center', height: '52px', padding: '0 4px 0 16px' }}
                            >
                              <h1
                                style={{
                                  flex: '1',
                                  margin: '0',
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: 'var(--text-3xl-font-size)',
                                  lineHeight: 'var(--text-3xl-line-height)',
                                  fontWeight: '600',
                                }}
                              >
                                Vidéos
                              </h1>
                              <button
                                onClick={v.goHome}
                                aria-label="Fermer et revenir à l’accueil"
                                style={{
                                  width: '44px',
                                  height: '44px',
                                  border: '0',
                                  background: 'transparent',
                                  color: 'var(--content-base-enable)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <DS.Glyph name="Close" size="24" />
                              </button>
                            </div>
                            <div
                              role="tablist"
                              aria-label="Toutes les vidéos"
                              onPointerDown={v.chipDown}
                              onPointerMove={v.chipMove}
                              onPointerUp={v.chipUp}
                              onPointerLeave={v.chipUp}
                              onWheel={v.chipWheel}
                              style={{
                                display: 'flex',
                                gap: '8px',
                                overflowX: 'auto',
                                padding: '4px 16px 12px',
                                scrollbarWidth: 'none',
                                touchAction: 'pan-x',
                                cursor: 'grab',
                                userSelect: 'none',
                              }}
                            >
                              {(v.mosCats || []).map((mc74, i74) => (
                                <Fragment key={i74}>
                                  <button
                                    role="tab"
                                    aria-selected={mc74?.on}
                                    aria-disabled={mc74?.dis}
                                    onClick={mc74?.pick}
                                    style={{
                                      opacity: `${s(mc74?.op)}`,
                                      flex: 'none',
                                      height: '34px',
                                      padding: '0 14px',
                                      borderRadius: '9999px',
                                      border: `1px solid ${s(mc74?.bd)}`,
                                      background: `${s(mc74?.bg)}`,
                                      color: `${s(mc74?.fg)}`,
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-sm-font-size)',
                                      fontWeight: '600',
                                      whiteSpace: 'nowrap',
                                      cursor: `${s(mc74?.cur)}`,
                                    }}
                                  >
                                    {t(mc74?.name)}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : null}
                      <div
                        className="lt-mosbody"
                        style={{
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          scrollbarWidth: 'none',
                          padding: '12px 12px 96px',
                        }}
                      >
                        {v.mosShowSub ? (
                          <>
                            <div style={{ maxWidth: '1040px', margin: '0 auto 8px' }}>
                              <DS.Title label="Vidéos" linkLabel="Voir plus" showLink={v.no} />
                            </div>
                            <p
                              className="lt-mossub"
                              style={{
                                maxWidth: '1040px',
                                margin: '0 auto 20px',
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-md-font-size)',
                                lineHeight: 'var(--text-md-line-height)',
                                color: 'var(--content-secondary-enable)',
                              }}
                            >
                              Toutes nos vidéos, de la plus récente à la plus ancienne. Survolez pour un aperçu, cliquez
                              pour regarder.
                            </p>
                          </>
                        ) : null}
                        <div
                          className="lt-mosgrid"
                          style={{
                            maxWidth: `${s(v.mosMax)}`,
                            margin: '0 auto',
                            display: 'grid',
                            gridTemplateColumns: `${s(v.mosCols)}`,
                            gap: `${s(v.mosGap)}`,
                          }}
                        >
                          {(v.mosTiles || []).map((mt75, i75) => (
                            <Fragment key={i75}>
                              <button
                                data-mostile="1"
                                onClick={mt75?.open}
                                aria-label={mt75?.aria}
                                style={{
                                  position: 'relative',
                                  display: 'block',
                                  aspectRatio: '9 / 16',
                                  padding: '0',
                                  border: '0',
                                  borderRadius: '6px',
                                  overflow: 'hidden',
                                  background: 'var(--background-static-dark-raised)',
                                  cursor: 'pointer',
                                  textAlign: 'left',
                                }}
                              >
                                <img
                                  src={mt75?.img}
                                  alt=""
                                  draggable="false"
                                  className={mt75?.kb}
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                  }}
                                />
                                {mt75?.hasClip ? (
                                  <>
                                    <video
                                      data-mosv="1"
                                      src={mt75?.clip}
                                      muted
                                      loop
                                      playsInline
                                      preload="none"
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        opacity: '0',
                                        transition: 'opacity .2s',
                                        pointerEvents: 'none',
                                      }}
                                    />
                                  </>
                                ) : null}
                                <span
                                  aria-hidden="true"
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    background:
                                      'linear-gradient(180deg, transparent 45%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                  }}
                                />
                                <span
                                  style={{
                                    position: 'absolute',
                                    left: '8px',
                                    top: '8px',
                                    height: '24px',
                                    padding: '0 8px 0 4px',
                                    borderRadius: '9999px',
                                    background: 'var(--background-scrim)',
                                    color: 'var(--content-static-light)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-xs-font-size)',
                                    fontWeight: '500',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '2px',
                                  }}
                                >
                                  <DS.Glyph name="Play" size="16" />
                                  {t(mt75?.dur)}
                                </span>
                                <span
                                  style={{
                                    position: 'absolute',
                                    left: '10px',
                                    right: '10px',
                                    bottom: '10px',
                                    color: 'var(--content-static-light)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-sm-font-size)',
                                    lineHeight: 'var(--text-sm-line-height)',
                                    fontWeight: '600',
                                    display: '-webkit-box',
                                    WebkitLineClamp: '4',
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden',
                                  }}
                                >
                                  {t(mt75?.title)}
                                  <span
                                    style={{
                                      display: 'block',
                                      marginTop: '4px',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      fontWeight: '500',
                                      opacity: '.8',
                                    }}
                                  >
                                    {t(mt75?.meta)}
                                  </span>
                                </span>
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
                {v.isRevue ? (
                  <>
                    <div
                      className="lt-sheet-in lt-revroot"
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '55',
                        background: 'var(--background-static-dark-raised)',
                        color: 'var(--content-static-light)',
                        overflow: 'hidden',
                      }}
                    >
                      {v.isDeskDev ? (
                        <>
                          <div
                            style={{
                              position: 'absolute',
                              inset: '0',
                              overflowY: 'auto',
                              scrollbarWidth: 'none',
                              fontFamily: 'var(--font-sans)',
                            }}
                          >
                            <div
                              style={{
                                width: '100%',
                                maxWidth: '1040px',
                                margin: '0 auto',
                                padding: '28px 0 48px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '20px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-heading)',
                                      fontSize: 'var(--text-2xl-font-size)',
                                      lineHeight: 'var(--text-2xl-line-height)',
                                      fontWeight: '500',
                                    }}
                                  >
                                    {t(v.rev?.name)}
                                  </span>
                                  <span style={{ fontSize: 'var(--text-sm-font-size)', opacity: '.8' }}>
                                    {t(v.rev?.sub)}
                                  </span>
                                </div>
                                <span
                                  style={{
                                    height: '26px',
                                    padding: '0 10px',
                                    borderRadius: '9999px',
                                    background: 'var(--background-primary-enable)',
                                    fontSize: 'var(--text-xs-font-size)',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                  }}
                                >
                                  {t(v.rev?.badge)}
                                </span>
                                <button
                                  onClick={v.closeRevue}
                                  aria-label="Fermer la revue"
                                  style={{
                                    width: '44px',
                                    height: '44px',
                                    border: '0',
                                    borderRadius: '9999px',
                                    background: 'color-mix(in srgb, var(--content-static-light) 14%, transparent)',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <DS.Glyph name="Close" size="22" />
                                </button>
                              </div>
                              <div style={{ display: 'flex', gap: '6px' }}>
                                {(v.revSegs || []).map((sg76, i76) => (
                                  <Fragment key={i76}>
                                    <span
                                      style={{
                                        flex: '1',
                                        height: '4px',
                                        borderRadius: '9999px',
                                        background: 'color-mix(in srgb, var(--content-static-light) 25%, transparent)',
                                        overflow: 'hidden',
                                      }}
                                    >
                                      <span
                                        className={sg76?.cls}
                                        style={{
                                          display: 'block',
                                          height: '4px',
                                          width: `${s(sg76?.w)}`,
                                          background: 'var(--content-static-light)',
                                        }}
                                      />
                                    </span>
                                  </Fragment>
                                ))}
                              </div>
                              {(v.revItems || []).map((ri77, i77) => (
                                <Fragment key={i77}>
                                  {ri77?.on ? (
                                    <>
                                      <div
                                        style={{
                                          display: 'grid',
                                          gridTemplateColumns: '640px minmax(0,1fr)',
                                          gap: '32px',
                                          alignItems: 'stretch',
                                        }}
                                      >
                                        <div
                                          onClick={v.revNext}
                                          style={{
                                            position: 'relative',
                                            aspectRatio: '16 / 9',
                                            borderRadius: '8px',
                                            overflow: 'hidden',
                                            background: 'var(--background-static-dark)',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          <div className={`lt-mont ${s(ri77?.fx)}`}>
                                            <img src={ri77?.s1} alt="" className="lt-m1" />
                                            <img src={ri77?.s2} alt="" className="lt-m2" />
                                            <img src={ri77?.s3} alt="" className="lt-m3" />
                                            <span className="lt-fxl" aria-hidden="true" />
                                          </div>
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '14px',
                                            padding: '8px 0',
                                          }}
                                        >
                                          <span
                                            style={{
                                              alignSelf: 'flex-start',
                                              height: '26px',
                                              padding: '0 10px',
                                              borderRadius: '4px',
                                              background:
                                                'color-mix(in srgb, var(--content-static-light) 14%, transparent)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              fontWeight: '600',
                                              letterSpacing: '.04em',
                                              display: 'flex',
                                              alignItems: 'center',
                                            }}
                                          >
                                            {t(ri77?.n)} · {t(ri77?.rub)}
                                          </span>
                                          <span
                                            style={{
                                              fontFamily: 'var(--font-heading)',
                                              fontSize: 'var(--text-3xl-font-size)',
                                              lineHeight: 'var(--text-3xl-line-height)',
                                              fontWeight: '500',
                                              textWrap: 'pretty',
                                            }}
                                          >
                                            {t(ri77?.title)}
                                          </span>
                                          <span
                                            style={{
                                              fontSize: 'var(--text-lg-font-size)',
                                              lineHeight: 'var(--text-lg-line-height)',
                                              opacity: '.9',
                                            }}
                                          >
                                            {t(ri77?.text)}
                                          </span>
                                          <span style={{ flex: '1' }} />
                                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <span className="lt-lightbtn" style={{ display: 'flex' }}>
                                              <DS.Button variant="secondary" size="sm" onClick={ri77?.read}>
                                                Lire l’article
                                              </DS.Button>
                                            </span>
                                            <span style={{ flex: '1' }} />
                                            <button
                                              onClick={v.revPrev}
                                              aria-label="Sujet précédent"
                                              style={{
                                                width: '48px',
                                                height: '48px',
                                                border: '0',
                                                borderRadius: '9999px',
                                                background:
                                                  'color-mix(in srgb, var(--content-static-light) 14%, transparent)',
                                                color: 'var(--content-static-light)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer',
                                              }}
                                            >
                                              <DS.Glyph name="ChevronLeft" size="22" />
                                            </button>
                                            <button
                                              onClick={v.revNext}
                                              aria-label="Sujet suivant"
                                              style={{
                                                width: '48px',
                                                height: '48px',
                                                border: '0',
                                                borderRadius: '9999px',
                                                background:
                                                  'color-mix(in srgb, var(--content-static-light) 14%, transparent)',
                                                color: 'var(--content-static-light)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer',
                                              }}
                                            >
                                              <DS.Glyph name="ChevronRight" size="22" />
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </>
                                  ) : null}
                                </Fragment>
                              ))}
                              <div
                                style={{
                                  marginTop: '8px',
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(5, minmax(0,1fr))',
                                  gap: '12px',
                                }}
                              >
                                {(v.revItems || []).map((ri78, i78) => (
                                  <Fragment key={i78}>
                                    <button
                                      onClick={ri78?.go}
                                      aria-current={ri78?.cur}
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '8px',
                                        padding: '0',
                                        border: '0',
                                        background: 'transparent',
                                        color: 'var(--content-static-light)',
                                        fontFamily: 'var(--font-sans)',
                                        textAlign: 'left',
                                        cursor: 'pointer',
                                        opacity: `${s(ri78?.op)}`,
                                      }}
                                    >
                                      <span
                                        style={{
                                          position: 'relative',
                                          display: 'block',
                                          width: '100%',
                                          aspectRatio: '16 / 9',
                                          borderRadius: '6px',
                                          overflow: 'hidden',
                                          outline: `2px solid ${s(ri78?.ring)}`,
                                          outlineOffset: '2px',
                                        }}
                                      >
                                        <img
                                          src={ri78?.s1}
                                          alt=""
                                          style={{
                                            position: 'absolute',
                                            inset: '0',
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                          }}
                                        />
                                      </span>
                                      <span
                                        style={{
                                          fontSize: 'var(--text-xs-font-size)',
                                          fontWeight: '600',
                                          letterSpacing: '.04em',
                                          opacity: '.75',
                                        }}
                                      >
                                        {t(ri78?.n)} · {t(ri78?.rub)}
                                      </span>
                                      <span
                                        style={{
                                          fontFamily: 'var(--font-heading)',
                                          fontSize: 'var(--text-sm-font-size)',
                                          lineHeight: '1.3',
                                        }}
                                      >
                                        {t(ri78?.title)}
                                      </span>
                                    </button>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                          </div>
                        </>
                      ) : null}
                      {v.notDesk ? (
                        <>
                          {(v.revItems || []).map((ri79, i79) => (
                            <Fragment key={i79}>
                              {ri79?.on ? (
                                <>
                                  <div className="lt-in" style={{ position: 'absolute', inset: '0' }}>
                                    <div className={`lt-mont ${s(ri79?.fx)}`}>
                                      <img src={ri79?.s1} alt="" className="lt-m1" />
                                      <img src={ri79?.s2} alt="" className="lt-m2" />
                                      <img src={ri79?.s3} alt="" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                    <span
                                      aria-hidden="true"
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        background:
                                          'linear-gradient(180deg, color-mix(in srgb, var(--background-static-dark-raised) 70%, transparent) 0%, transparent 28%, transparent 42%, color-mix(in srgb, var(--background-static-dark-raised) 95%, transparent) 100%)',
                                      }}
                                    />
                                    <div
                                      style={{
                                        position: 'absolute',
                                        left: '20px',
                                        right: '20px',
                                        bottom: '44px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '10px',
                                      }}
                                    >
                                      <span
                                        style={{
                                          alignSelf: 'flex-start',
                                          height: '24px',
                                          padding: '0 10px',
                                          borderRadius: '4px',
                                          background: 'var(--background-scrim)',
                                          fontFamily: 'var(--font-sans)',
                                          fontSize: 'var(--text-xs-font-size)',
                                          fontWeight: '600',
                                          letterSpacing: '.04em',
                                          display: 'flex',
                                          alignItems: 'center',
                                        }}
                                      >
                                        {t(ri79?.n)} · {t(ri79?.rub)}
                                      </span>
                                      <span
                                        style={{
                                          fontFamily: 'var(--font-heading)',
                                          fontSize: 'var(--text-2xl-font-size)',
                                          lineHeight: 'var(--text-2xl-line-height)',
                                          fontWeight: '500',
                                          textWrap: 'pretty',
                                        }}
                                      >
                                        {t(ri79?.title)}
                                      </span>
                                      <span
                                        style={{
                                          fontFamily: 'var(--font-sans)',
                                          fontSize: 'var(--text-md-font-size)',
                                          lineHeight: 'var(--text-md-line-height)',
                                          opacity: '.92',
                                        }}
                                      >
                                        {t(ri79?.text)}
                                      </span>
                                      <div data-theme="dark" style={{ display: 'flex', paddingTop: '4px' }}>
                                        <DS.Button variant="secondary" size="sm" onClick={ri79?.read}>
                                          Lire l’article
                                        </DS.Button>
                                      </div>
                                    </div>
                                  </div>
                                </>
                              ) : null}
                            </Fragment>
                          ))}
                          <button
                            onClick={v.revPrev}
                            aria-label="Sujet précédent"
                            style={{
                              position: 'absolute',
                              left: '0',
                              top: '120px',
                              bottom: '260px',
                              width: '35%',
                              border: '0',
                              background: 'transparent',
                              cursor: 'pointer',
                            }}
                          />
                          <button
                            onClick={v.revNext}
                            aria-label="Sujet suivant"
                            style={{
                              position: 'absolute',
                              right: '0',
                              top: '120px',
                              bottom: '260px',
                              width: '65%',
                              border: '0',
                              background: 'transparent',
                              cursor: 'pointer',
                            }}
                          />
                          <div
                            style={{
                              position: 'absolute',
                              left: '12px',
                              right: '12px',
                              top: '56px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '10px',
                            }}
                          >
                            <div style={{ display: 'flex', gap: '4px' }}>
                              {(v.revSegs || []).map((sg80, i80) => (
                                <Fragment key={i80}>
                                  <span
                                    style={{
                                      flex: '1',
                                      height: '3px',
                                      borderRadius: '9999px',
                                      background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                      overflow: 'hidden',
                                    }}
                                  >
                                    <span
                                      className={sg80?.cls}
                                      style={{
                                        display: 'block',
                                        height: '3px',
                                        width: `${s(sg80?.w)}`,
                                        background: 'var(--content-static-light)',
                                      }}
                                    />
                                  </span>
                                </Fragment>
                              ))}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                                <span
                                  style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-md-font-size)',
                                    fontWeight: '600',
                                  }}
                                >
                                  {t(v.rev?.name)}
                                </span>
                                <span
                                  style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-xs-font-size)',
                                    opacity: '.8',
                                  }}
                                >
                                  {t(v.rev?.sub)}
                                </span>
                              </div>
                              <button
                                onClick={v.closeRevue}
                                aria-label="Fermer la revue"
                                style={{
                                  width: '44px',
                                  height: '44px',
                                  border: '0',
                                  background: 'transparent',
                                  color: 'var(--content-static-light)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <DS.Glyph name="Close" size="24" />
                              </button>
                            </div>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isReader ? (
                  <>
                    <div
                      data-rdr="1"
                      className={`${s(v.readerAnim)} ${s(v.rdLand)}`}
                      onPointerDown={v.onDown}
                      onPointerUp={v.onUp}
                      onWheel={v.onWheel}
                      style={{
                        position: 'absolute',
                        top: '0',
                        bottom: '0',
                        left: `${s(v.rdInset)}px`,
                        right: `${s(v.rdInset)}px`,
                        boxShadow: '0 0 0 600px var(--background-static-dark)',
                        zIndex: '50',
                        overflow: 'hidden',
                        background: 'var(--background-static-dark-raised)',
                        touchAction: `${s(v.readerTouch)}`,
                        userSelect: 'none',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          inset: '0',
                          transform: `translateY(${s(v.stackY)})`,
                          transition: 'transform .38s cubic-bezier(.2,.8,.2,1)',
                        }}
                      >
                        {(v.slides || []).map((v81, i81) => (
                          <Fragment key={i81}>
                            <div data-slide="1" style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
                              {v81?.tall ? (
                                <>
                                  <img
                                    src={v81?.img}
                                    alt=""
                                    draggable="false"
                                    className={`${s(v81?.kb)} lt-media`}
                                    style={{
                                      position: 'absolute',
                                      top: '0',
                                      bottom: '0',
                                      left: `${s(v.mediaL)}`,
                                      width: `${s(v.mediaW)}`,
                                      height: '100%',
                                      objectFit: 'cover',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v81?.isGta ? (
                                <>
                                  <video
                                    data-short="1"
                                    className="lt-media"
                                    data-on={v81?.onStr}
                                    src={v81?.clipV}
                                    loop
                                    playsInline
                                    muted
                                    preload="auto"
                                    style={{
                                      position: 'absolute',
                                      top: '0',
                                      bottom: '0',
                                      left: `${s(v.mediaL)}`,
                                      width: `${s(v.mediaW)}`,
                                      height: '100%',
                                      objectFit: `${s(v81?.clipFit)}`,
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v81?.wide ? (
                                <>
                                  <img
                                    src={v81?.img}
                                    alt=""
                                    draggable="false"
                                    style={{
                                      position: 'absolute',
                                      inset: '-40px',
                                      width: 'calc(100% + 80px)',
                                      height: 'calc(100% + 80px)',
                                      objectFit: 'cover',
                                      filter: 'blur(28px) brightness(.55)',
                                    }}
                                  />
                                  <div
                                    style={{
                                      position: 'absolute',
                                      left: '0',
                                      right: '0',
                                      top: '50%',
                                      transform: 'translateY(-62%)',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                    }}
                                  >
                                    <img
                                      src={v81?.img}
                                      alt=""
                                      draggable="false"
                                      className={v81?.kb}
                                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                  </div>
                                </>
                              ) : null}
                              {v81?.sprite ? (
                                <>
                                  <div
                                    aria-hidden="true"
                                    style={{
                                      position: 'absolute',
                                      top: '0',
                                      bottom: '0',
                                      left: '50%',
                                      height: '100%',
                                      aspectRatio: '16 / 9',
                                      transform: 'translateX(-50%) scale(1.15)',
                                      overflow: 'hidden',
                                      filter: 'blur(28px) brightness(.55)',
                                    }}
                                  >
                                    <img
                                      src={v81?.img}
                                      alt=""
                                      draggable="false"
                                      style={{
                                        position: 'absolute',
                                        width: '800%',
                                        height: '800%',
                                        maxWidth: 'none',
                                        left: `${s(v81?.sx)}`,
                                        top: `${s(v81?.sy)}`,
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      position: 'absolute',
                                      left: '0',
                                      right: '0',
                                      top: '50%',
                                      transform: 'translateY(-62%)',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                    }}
                                  >
                                    <div className={v81?.kb} style={{ position: 'absolute', inset: '0' }}>
                                      <img
                                        src={v81?.img}
                                        alt=""
                                        draggable="false"
                                        style={{
                                          position: 'absolute',
                                          width: '800%',
                                          height: '800%',
                                          maxWidth: 'none',
                                          left: `${s(v81?.sx)}`,
                                          top: `${s(v81?.sy)}`,
                                        }}
                                      />
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              {v81?.adOn ? (
                                <>
                                  <div
                                    role="region"
                                    aria-label="Publicité"
                                    style={{
                                      position: 'absolute',
                                      inset: '0',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <img
                                      src={v.ad?.img}
                                      alt=""
                                      className="lt-kb"
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                      }}
                                    />
                                  </div>
                                </>
                              ) : null}
                              {v81?.adOn ? (
                                <>
                                  <div
                                    style={{
                                      position: 'absolute',
                                      zIndex: '7',
                                      top: '104px',
                                      left: '16px',
                                      right: '64px',
                                      display: 'flex',
                                      alignItems: 'flex-start',
                                      gap: '10px',
                                      color: 'var(--content-static-light)',
                                    }}
                                  >
                                    <div
                                      style={{
                                        flex: '1',
                                        minWidth: '0',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '6px',
                                      }}
                                    >
                                      <span
                                        style={{
                                          alignSelf: 'flex-start',
                                          height: '22px',
                                          padding: '0 8px',
                                          borderRadius: '4px',
                                          background: 'var(--background-scrim)',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '700',
                                          letterSpacing: '.06em',
                                        }}
                                      >
                                        PUBLICITÉ · {t(v.ad?.left)}
                                      </span>
                                      <span
                                        style={{
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '600',
                                          textShadow:
                                            '0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                        }}
                                      >
                                        {t(v.ad?.brand)}
                                      </span>
                                      <span
                                        style={{
                                          fontFamily: 'var(--font-serif)',
                                          fontSize: 'var(--text-lg-font-size)',
                                          lineHeight: 'var(--text-lg-line-height)',
                                          fontWeight: '500',
                                          textShadow:
                                            '0 1px 3px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                        }}
                                      >
                                        {t(v.ad?.line)}
                                      </span>
                                      <div data-theme="dark" style={{ display: 'flex' }}>
                                        <DS.Button variant="filled" size="sm">
                                          En savoir plus
                                        </DS.Button>
                                      </div>
                                    </div>
                                    <button
                                      onClick={v.ad?.skip}
                                      disabled={v.ad?.locked}
                                      style={{
                                        flex: 'none',
                                        height: '36px',
                                        padding: '0 12px',
                                        border:
                                          '1px solid color-mix(in srgb, var(--content-static-light) 50%, transparent)',
                                        borderRadius: '9999px',
                                        background: 'var(--background-scrim)',
                                        color: 'var(--content-static-light)',
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: 'var(--text-sm-font-size)',
                                        fontWeight: '500',
                                        cursor: 'pointer',
                                        whiteSpace: 'nowrap',
                                        opacity: `${s(v.ad?.skipOpacity)}`,
                                      }}
                                    >
                                      {t(v.ad?.skipLabel)}
                                    </button>
                                  </div>
                                </>
                              ) : null}
                              <div
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  background:
                                    'linear-gradient(180deg, color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent) 0%, transparent 22%, transparent 48%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                }}
                              />
                              {v81?.active ? (
                                <>
                                  <div
                                    data-scrub="1"
                                    role="slider"
                                    aria-label="Progression de la vidéo"
                                    style={{
                                      position: 'absolute',
                                      zIndex: '6',
                                      left: `${s(v.barL)}`,
                                      width: `${s(v.barW)}`,
                                      bottom: '6px',
                                      height: '36px',
                                      display: 'flex',
                                      alignItems: 'center',
                                    }}
                                  >
                                    <div
                                      className="lt-trk"
                                      style={{
                                        width: '100%',
                                        borderRadius: '9999px',
                                        background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                      }}
                                    >
                                      <div
                                        data-sprog="1"
                                        style={{
                                          height: '100%',
                                          width: '0%',
                                          background: 'var(--content-static-light)',
                                          transition: 'width .25s linear',
                                        }}
                                      />
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              {v81?.subOn ? (
                                <>
                                  {v.subWide ? (
                                    <>
                                      <span
                                        className="lt-subw"
                                        style={{
                                          position: 'absolute',
                                          zIndex: '2',
                                          left: `${s(v.barL)}`,
                                          width: `${s(v.barW)}`,
                                          bottom: '64px',
                                          textAlign: 'center',
                                          pointerEvents: 'none',
                                        }}
                                      >
                                        <span
                                          style={{
                                            padding: '4px 10px',
                                            borderRadius: '4px',
                                            background: 'var(--background-scrim)',
                                            color: 'var(--content-static-light)',
                                            fontSize: 'var(--text-md-font-size)',
                                            lineHeight: 'var(--text-md-line-height)',
                                            fontWeight: '500',
                                            boxDecorationBreak: 'clone',
                                            WebkitBoxDecorationBreak: 'clone',
                                          }}
                                        >
                                          {t(v81?.sub)}
                                        </span>
                                      </span>
                                    </>
                                  ) : null}
                                </>
                              ) : null}
                              <div
                                className="lt-rtext"
                                style={{
                                  position: 'absolute',
                                  left: `${s(v.rtextL)}`,
                                  right: `${s(v.textR)}`,
                                  transition: 'left .25s ease',
                                  maxWidth: `${s(v.textMax)}`,
                                  bottom: `${s(v.textBottom)}px`,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                }}
                              >
                                {v81?.subIn ? (
                                  <>
                                    <span
                                      style={{
                                        alignSelf: 'flex-start',
                                        padding: '4px 10px',
                                        borderRadius: '4px',
                                        background: 'var(--background-scrim)',
                                        color: 'var(--content-static-light)',
                                        fontSize: 'var(--text-md-font-size)',
                                        lineHeight: 'var(--text-md-line-height)',
                                        fontWeight: '500',
                                      }}
                                    >
                                      {t(v81?.sub)}
                                    </span>
                                  </>
                                ) : null}
                                {v81?.hasSponsor ? (
                                  <>
                                    <span
                                      style={{
                                        fontSize: 'var(--text-xs-font-size)',
                                        lineHeight: 'var(--text-xs-line-height)',
                                        fontWeight: '500',
                                        color: 'var(--content-static-light)',
                                        opacity: '.85',
                                      }}
                                    >
                                      ⓘ {t(v81?.sponsor)}
                                    </span>
                                  </>
                                ) : null}
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '8px',
                                    alignItems: 'flex-start',
                                    paddingTop: '4px',
                                  }}
                                >
                                  {v81?.hasLong ? (
                                    <>
                                      <span
                                        style={{
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          color: 'var(--content-static-light)',
                                        }}
                                      >
                                        Ce court est tiré du grand format « {t(v81?.longTitle)} » · {t(v81?.longDur)}
                                      </span>
                                    </>
                                  ) : null}
                                  <div data-theme="dark" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {v81?.hasHoriz ? (
                                      <>
                                        <DS.Button variant="filled" size="sm" onClick={v81?.openHoriz}>
                                          Voir la vidéo · {t(v81?.horizDur)}
                                        </DS.Button>
                                      </>
                                    ) : null}
                                    {v81?.hasLong ? (
                                      <>
                                        <span className="lt-lightbtn" style={{ display: 'flex' }}>
                                          <DS.Button variant="secondary" size="sm" onClick={v81?.openLong}>
                                            Grand format
                                          </DS.Button>
                                        </span>
                                      </>
                                    ) : null}
                                    <span className="lt-lightbtn" style={{ display: 'flex' }}>
                                      <DS.Button variant="secondary" size="sm" onClick={v81?.readArt}>
                                        Lire l’article
                                      </DS.Button>
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="lt-ui"
                                style={{
                                  position: 'absolute',
                                  right: `${s(v.railRight)}`,
                                  bottom: `${s(v.railBottom)}px`,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'center',
                                  gap: '12px',
                                  color: 'var(--content-static-light)',
                                }}
                              >
                                <button
                                  aria-label="Partager"
                                  title="Partager"
                                  style={{
                                    width: '44px',
                                    height: '44px',
                                    padding: '0',
                                    border: '0',
                                    borderRadius: '9999px',
                                    background: 'transparent',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <DS.Glyph name="Share" size="24" />
                                </button>
                                <button
                                  aria-label="Regarder plus tard"
                                  title="Regarder plus tard"
                                  style={{
                                    width: '44px',
                                    height: '44px',
                                    padding: '0',
                                    border: '0',
                                    borderRadius: '9999px',
                                    background: 'transparent',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <DS.Glyph name="Save" size="24" />
                                </button>
                              </div>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      {v.navArrows ? (
                        <>
                          <div
                            className="lt-ui"
                            style={{
                              position: 'absolute',
                              zIndex: '7',
                              right: `${s(v.arrowsR)}`,
                              top: '50%',
                              transform: 'translateY(-50%)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '12px',
                            }}
                          >
                            <button
                              onClick={v.goPrev}
                              aria-label="Vidéo précédente"
                              style={{
                                width: '52px',
                                height: '52px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'color-mix(in srgb, var(--content-static-light) 16%, transparent)',
                                color: 'var(--content-static-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                              }}
                            >
                              <DS.Glyph name="ArrowUp" size="22" />
                            </button>
                            <button
                              onClick={v.goNext}
                              aria-label="Vidéo suivante"
                              style={{
                                width: '52px',
                                height: '52px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'color-mix(in srgb, var(--content-static-light) 16%, transparent)',
                                color: 'var(--content-static-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                              }}
                            >
                              <DS.Glyph name="ArrowDown" size="22" />
                            </button>
                          </div>
                        </>
                      ) : null}
                      {v.navArrows ? (
                        <>
                          <button
                            className="lt-ui"
                            onClick={v.openCats}
                            aria-label="En continu : toutes les vidéos par date"
                            style={{
                              position: 'absolute',
                              zIndex: '7',
                              top: '40px',
                              right: `${s(v.tlBtnR)}`,
                              height: '44px',
                              padding: '0 16px 0 12px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 16%, transparent)',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              fontFamily: 'var(--font-sans)',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '600',
                              cursor: 'pointer',
                            }}
                          >
                            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 640 640" fill="currentColor">
                              <path d="M320 128C426 128 512 214 512 320C512 426 426 512 320 512C254.8 512 197.1 479.5 162.4 429.7C152.3 415.2 132.3 411.7 117.8 421.8C103.3 431.9 99.8 451.9 109.9 466.4C156.1 532.6 233 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C234.3 64 158.5 106.1 112 170.7L112 144C112 126.3 97.7 112 80 112C62.3 112 48 126.3 48 144L48 256C48 273.7 62.3 288 80 288L104.6 288C105.1 288 105.6 288 106.1 288L192.1 288C209.8 288 224.1 273.7 224.1 256C224.1 238.3 209.8 224 192.1 224L153.8 224C186.9 166.6 249 128 320 128zM344 216C344 202.7 333.3 192 320 192C306.7 192 296 202.7 296 216L296 320C296 326.4 298.5 332.5 303 337L375 409C384.4 418.4 399.6 418.4 408.9 409C418.2 399.6 418.3 384.4 408.9 375.1L343.9 310.1L343.9 216z" />
                            </svg>
                            En continu
                          </button>
                        </>
                      ) : null}
                      {v.seekL ? (
                        <>
                          <div
                            aria-hidden="true"
                            className="lt-fade"
                            style={{
                              position: 'absolute',
                              zIndex: '6',
                              left: '0',
                              top: '25%',
                              bottom: '25%',
                              width: '42%',
                              borderRadius: '0 9999px 9999px 0',
                              background: 'color-mix(in srgb, var(--content-static-light) 14%, transparent)',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '4px',
                              pointerEvents: 'none',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '600',
                            }}
                          >
                            <span style={{ fontSize: 'var(--text-xl-font-size)', letterSpacing: '-4px' }}>◀◀</span>
                            10 s
                          </div>
                        </>
                      ) : null}
                      {v.seekR ? (
                        <>
                          <div
                            aria-hidden="true"
                            className="lt-fade"
                            style={{
                              position: 'absolute',
                              zIndex: '6',
                              right: '0',
                              top: '25%',
                              bottom: '25%',
                              width: '42%',
                              borderRadius: '9999px 0 0 9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 14%, transparent)',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '4px',
                              pointerEvents: 'none',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '600',
                            }}
                          >
                            <span style={{ fontSize: 'var(--text-xl-font-size)', letterSpacing: '-4px' }}>▶▶</span>
                            10 s
                          </div>
                        </>
                      ) : null}
                      {v.x2On ? (
                        <>
                          <div
                            role="status"
                            style={{
                              position: 'absolute',
                              zIndex: '7',
                              left: '50%',
                              top: '104px',
                              transform: 'translateX(-50%)',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '6px',
                              pointerEvents: 'none',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            <span
                              style={{
                                height: '32px',
                                padding: '0 14px',
                                borderRadius: '9999px',
                                background: 'var(--background-scrim)',
                                display: 'flex',
                                alignItems: 'center',
                                fontSize: 'var(--text-sm-font-size)',
                                fontWeight: '600',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              Vitesse ×2 ▶▶
                            </span>
                            <span
                              style={{
                                fontSize: 'var(--text-xs-font-size)',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                                textShadow:
                                  '0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                              }}
                            >
                              ↓ Glisser vers le bas pour verrouiller
                            </span>
                          </div>
                        </>
                      ) : null}
                      {v.x2Locked ? (
                        <>
                          <button
                            onClick={v.x2Unlock}
                            aria-label="Vitesse ×2 verrouillée. Revenir à la vitesse normale"
                            style={{
                              position: 'absolute',
                              zIndex: '7',
                              left: '50%',
                              top: '104px',
                              transform: 'translateX(-50%)',
                              height: '36px',
                              padding: '0 14px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'var(--background-base-enable)',
                              color: 'var(--content-base-enable)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '600',
                              whiteSpace: 'nowrap',
                              cursor: 'pointer',
                            }}
                          >
                            ×2 verrouillé · Revenir à ×1
                          </button>
                        </>
                      ) : null}
                      <div
                        className="lt-ui"
                        style={{
                          position: 'absolute',
                          left: '8px',
                          right: '8px',
                          top: `${s(v.chromeTop)}px`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <button
                          onClick={v.openCats}
                          aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                          title="Toutes les vidéos"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 640 640" fill="currentColor">
                            <path d="M320 128C426 128 512 214 512 320C512 426 426 512 320 512C254.8 512 197.1 479.5 162.4 429.7C152.3 415.2 132.3 411.7 117.8 421.8C103.3 431.9 99.8 451.9 109.9 466.4C156.1 532.6 233 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C234.3 64 158.5 106.1 112 170.7L112 144C112 126.3 97.7 112 80 112C62.3 112 48 126.3 48 144L48 256C48 273.7 62.3 288 80 288L104.6 288C105.1 288 105.6 288 106.1 288L192.1 288C209.8 288 224.1 273.7 224.1 256C224.1 238.3 209.8 224 192.1 224L153.8 224C186.9 166.6 249 128 320 128zM344 216C344 202.7 333.3 192 320 192C306.7 192 296 202.7 296 216L296 320C296 326.4 298.5 332.5 303 337L375 409C384.4 418.4 399.6 418.4 408.9 409C418.2 399.6 418.3 384.4 408.9 375.1L343.9 310.1L343.9 216z" />
                          </svg>
                        </button>
                        <span style={{ flex: '1' }} />
                        {v.isDeskDev ? (
                          <>
                            <button
                              onClick={v.toggleFs}
                              aria-label="Plein écran"
                              title="Plein écran (Échap pour quitter)"
                              style={{
                                width: '44px',
                                height: '44px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'transparent',
                                color: 'var(--content-static-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                              }}
                            >
                              <DS.Glyph name="Expand" size="22" />
                            </button>
                          </>
                        ) : null}
                        <button
                          onClick={v.toggleMute}
                          aria-label={v.muteLabel}
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {v.muted ? (
                            <>
                              <DS.Glyph name="Mute" size="24" />
                            </>
                          ) : null}
                          {v.unmuted ? (
                            <>
                              <DS.Glyph name="Volume" size="24" />
                            </>
                          ) : null}
                        </button>
                        <button
                          onClick={v.goHome}
                          aria-label="Fermer et revenir à l’accueil"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Close" size="24" />
                        </button>
                      </div>
                      {v.showSwipeHint ? (
                        <>
                          <span
                            data-hint="1"
                            style={{
                              position: 'absolute',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              bottom: `${s(v.hintBottom)}px`,
                              fontSize: 'var(--text-xs-font-size)',
                              lineHeight: 'var(--text-xs-line-height)',
                              fontWeight: '500',
                              color: 'var(--content-static-light)',
                              opacity: '.85',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              pointerEvents: 'none',
                            }}
                          >
                            <DS.Glyph name="ChevronUp" size="14" />
                            {t(v.swipeHint)}
                          </span>
                        </>
                      ) : null}
                      {v.sheet ? (
                        <>
                          <button
                            onClick={v.closeCats}
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            aria-label="Fermer le sommaire"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              zIndex: '7',
                              border: '0',
                              padding: '0',
                              background: 'transparent',
                              cursor: 'default',
                            }}
                          />
                          <div
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            onWheel={v.stop}
                            className="lt-rail-in"
                            role="navigation"
                            aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                            style={{
                              position: 'absolute',
                              zIndex: '8',
                              top: `${s(v.railTop)}px`,
                              left: '0',
                              bottom: `${s(v.railBot)}px`,
                              width: '156px',
                              display: 'flex',
                              flexDirection: 'column',
                              background:
                                'linear-gradient(90deg, color-mix(in srgb, var(--background-static-dark-raised) 80%, transparent) 0%, color-mix(in srgb, var(--background-static-dark-raised) 50%, transparent) 60%, transparent 100%)',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0 8px 8px 16px',
                                minHeight: '28px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '700',
                                  letterSpacing: '.09em',
                                  textTransform: 'uppercase',
                                  whiteSpace: 'nowrap',
                                  color: 'var(--content-static-light)',
                                  opacity: '.78',
                                }}
                              >
                                En continu
                              </span>
                            </div>
                            <div
                              className="lt-railsc"
                              style={{
                                flex: '1',
                                minHeight: '0',
                                overflowY: 'auto',
                                overscrollBehavior: 'contain',
                                scrollbarWidth: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                padding: '10px 8px 10px 16px',
                                WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                                maskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                              }}
                            >
                              {(v.cats || []).map((c82, i82) => (
                                <Fragment key={i82}>
                                  {c82?.newDay ? (
                                    <>
                                      <span
                                        style={{
                                          flex: 'none',
                                          marginTop: '8px',
                                          paddingLeft: '2px',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '700',
                                          letterSpacing: '.1em',
                                          textTransform: 'uppercase',
                                          color: 'var(--content-static-light)',
                                          opacity: '.7',
                                        }}
                                      >
                                        {t(c82?.dayLabel)}
                                      </span>
                                    </>
                                  ) : null}
                                  <button
                                    onClick={c82?.pick}
                                    aria-label={c82?.aria}
                                    aria-current={c82?.current}
                                    title={c82?.name}
                                    style={{
                                      flex: 'none',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      minHeight: '28px',
                                      padding: '0',
                                      border: '0',
                                      background: 'transparent',
                                      cursor: 'pointer',
                                      fontFamily: 'var(--font-sans)',
                                      textAlign: 'left',
                                    }}
                                  >
                                    <span
                                      style={{
                                        flex: 'none',
                                        display: 'block',
                                        width: `${s(c82?.tw)}`,
                                        height: `${s(c82?.th)}`,
                                        borderRadius: '2px',
                                        background: `${s(c82?.tc)}`,
                                        transition: 'height .2s ease',
                                      }}
                                    />
                                    <span
                                      style={{
                                        fontSize: `${s(c82?.fs)}`,
                                        lineHeight: '18px',
                                        fontWeight: `${s(c82?.fw)}`,
                                        letterSpacing: '.04em',
                                        color: `${s(c82?.fg)}`,
                                        background: `${s(c82?.bg)}`,
                                        borderRadius: '11px',
                                        padding: `${s(c82?.pad)}`,
                                        transition: 'all .2s ease',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {t(c82?.time)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isLongPortrait ? (
                  <>
                    <div
                      data-theme="dark"
                      style={{
                        flex: '1',
                        minHeight: '0',
                        overflowY: 'auto',
                        scrollbarWidth: 'none',
                        background: 'var(--background-page-base)',
                        color: 'var(--content-base-enable)',
                        paddingTop: '54px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', height: '48px', padding: '0 4px' }}>
                        <button
                          onClick={v.backFromLong}
                          aria-label="Retour"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: 'scaleX(-1)',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="ChevronRight" size="24" />
                        </button>
                        <span style={{ flex: '1', fontSize: 'var(--text-sm-font-size)', fontWeight: '500' }}>
                          Grand format
                        </span>
                        <button
                          aria-label="Partager"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <DS.Glyph name="Share" size="22" />
                        </button>
                        <button
                          aria-label="Regarder plus tard"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <DS.Glyph name="Save" size="22" />
                        </button>
                      </div>
                      <div
                        style={{
                          position: 'relative',
                          aspectRatio: '16 / 9',
                          overflow: 'hidden',
                          background: 'var(--background-static-dark-raised)',
                        }}
                      >
                        <img
                          src={v.long?.img}
                          alt=""
                          className="lt-kb"
                          style={{
                            position: 'absolute',
                            inset: '0',
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                        {v.longHasClip ? (
                          <>
                            <video
                              data-hz="1"
                              src={v.longClip}
                              autoPlay
                              loop
                              playsInline
                              muted
                              preload="auto"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                background: 'var(--background-static-dark-raised)',
                              }}
                            />
                          </>
                        ) : null}
                        {v.longHasSub ? (
                          <>
                            <span
                              style={{
                                position: 'absolute',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                bottom: '40px',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                background: 'var(--background-scrim)',
                                color: 'var(--content-static-light)',
                                fontSize: 'var(--text-sm-font-size)',
                                lineHeight: 'var(--text-sm-line-height)',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {t(v.longSub)}
                            </span>
                          </>
                        ) : null}
                        <div
                          data-scrub="1"
                          data-long="1"
                          role="slider"
                          aria-label="Progression du grand format"
                          style={{
                            position: 'absolute',
                            zIndex: '4',
                            left: '12px',
                            right: '12px',
                            bottom: '4px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          <div
                            className="lt-trk"
                            style={{
                              width: '100%',
                              borderRadius: '9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                            }}
                          >
                            <div
                              style={{
                                height: '100%',
                                width: `${s(v.longPct)}`,
                                background: 'var(--content-static-light)',
                              }}
                            />
                          </div>
                        </div>
                      </div>
                      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <span
                          style={{
                            fontSize: 'var(--text-xs-font-size)',
                            lineHeight: 'var(--text-xs-line-height)',
                            fontWeight: '600',
                            letterSpacing: '.04em',
                            color: 'var(--content-secondary-enable)',
                          }}
                        >
                          GRAND FORMAT · {t(v.long?.rub)} · {t(v.long?.dur)}
                        </span>
                        <h1
                          style={{
                            margin: '0',
                            fontFamily: 'var(--font-serif)',
                            fontWeight: '500',
                            fontSize: 'var(--text-3xl-font-size)',
                            lineHeight: 'var(--text-3xl-line-height)',
                            textWrap: 'pretty',
                          }}
                        >
                          {t(v.long?.title)}
                        </h1>
                        <p
                          style={{
                            margin: '0',
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'var(--text-lg-font-size)',
                            lineHeight: 'var(--text-lg-line-height)',
                            color: 'var(--content-secondary-enable)',
                          }}
                        >
                          {t(v.long?.desc)}
                        </p>
                        <div style={{ display: 'flex', paddingTop: '4px' }}>
                          <DS.Button variant="filled" size="sm" onClick={v.longReadArt}>
                            Lire l’article
                          </DS.Button>
                        </div>
                      </div>
                      <div style={{ padding: '0 16px 24px', display: 'flex', flexDirection: 'column' }}>
                        <h2
                          style={{
                            margin: '0 0 4px',
                            fontSize: 'var(--text-md-font-size)',
                            lineHeight: 'var(--text-md-line-height)',
                            fontWeight: '500',
                          }}
                        >
                          Chapitres
                        </h2>
                        {(v.longChaps || []).map((ch83, i83) => (
                          <Fragment key={i83}>
                            <button
                              onClick={ch83?.go}
                              aria-label={ch83?.aria}
                              aria-current={ch83?.on}
                              style={{
                                width: '100%',
                                textAlign: 'left',
                                background: 'transparent',
                                border: '0',
                                fontFamily: 'var(--font-sans)',
                                display: 'flex',
                                gap: '12px',
                                alignItems: 'center',
                                padding: '12px 0 12px 10px',
                                borderBottom: '1px solid var(--border-secondary-enable)',
                                borderLeft: `2px solid ${s(ch83?.mark)}`,
                                fontSize: 'var(--text-sm-font-size)',
                                lineHeight: 'var(--text-sm-line-height)',
                                textDecoration: 'none',
                                color: `${s(ch83?.col)}`,
                                fontWeight: `${s(ch83?.weight)}`,
                                cursor: 'pointer',
                              }}
                            >
                              <span
                                style={{
                                  width: '44px',
                                  color: 'var(--content-secondary-enable)',
                                  fontVariantNumeric: 'tabular-nums',
                                }}
                              >
                                {t(ch83?.t)}
                              </span>
                              <span style={{ flex: '1' }}>{t(ch83?.label)}</span>
                              <DS.Glyph name={ch83?.icon} size="16" />
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </>
                ) : null}
                {v.isHorizPort ? (
                  <>
                    <div
                      onPointerDown={v.onDown}
                      onPointerUp={v.onUp}
                      onWheel={v.onWheel}
                      data-theme="dark"
                      className={v.hzOpen}
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '50',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        touchAction: 'none',
                        userSelect: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'var(--background-static-dark-raised)',
                        color: 'var(--content-static-light)',
                        paddingTop: '54px',
                      }}
                    >
                      <div style={{ height: '52px' }} />
                      <div
                        className={v.hzAnim}
                        style={{
                          flex: '1',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          gap: '14px',
                        }}
                      >
                        <div
                          style={{
                            position: 'relative',
                            aspectRatio: '16 / 9',
                            overflow: 'hidden',
                            background: 'var(--background-static-dark-raised)',
                          }}
                        >
                          {v.hz?.isSprite ? (
                            <>
                              <div className="lt-kb" style={{ position: 'absolute', inset: '0' }}>
                                <img
                                  src={v.hz?.img}
                                  alt=""
                                  style={{
                                    position: 'absolute',
                                    width: '800%',
                                    height: '800%',
                                    maxWidth: 'none',
                                    left: `${s(v.hz?.sx)}`,
                                    top: `${s(v.hz?.sy)}`,
                                  }}
                                />
                              </div>
                            </>
                          ) : null}
                          {v.hz?.isImg ? (
                            <>
                              <img
                                src={v.hz?.img}
                                alt=""
                                className="lt-kb"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                }}
                              />
                            </>
                          ) : null}
                          {v.hz?.isGta ? (
                            <>
                              <video
                                data-hz="1"
                                src={v.hz?.clipH}
                                autoPlay
                                loop
                                playsInline
                                muted
                                preload="auto"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  background: 'var(--background-static-dark-raised)',
                                }}
                              />
                            </>
                          ) : null}
                          {v.ad?.on ? (
                            <>
                              <div
                                role="region"
                                aria-label="Publicité"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  overflow: 'hidden',
                                  background: 'var(--background-static-dark-raised)',
                                }}
                              >
                                <img
                                  src={v.ad?.img}
                                  alt=""
                                  className="lt-kb"
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                  }}
                                />
                              </div>
                            </>
                          ) : null}
                          {v.ad?.on ? (
                            <>
                              <div
                                style={{
                                  position: 'absolute',
                                  zIndex: '7',
                                  top: '8px',
                                  left: '10px',
                                  right: '10px',
                                  display: 'flex',
                                  alignItems: 'flex-start',
                                  gap: '10px',
                                  color: 'var(--content-static-light)',
                                }}
                              >
                                <div
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '6px',
                                  }}
                                >
                                  <span
                                    style={{
                                      alignSelf: 'flex-start',
                                      height: '22px',
                                      padding: '0 8px',
                                      borderRadius: '4px',
                                      background: 'var(--background-scrim)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      fontWeight: '700',
                                      letterSpacing: '.06em',
                                    }}
                                  >
                                    PUBLICITÉ · {t(v.ad?.left)}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      fontWeight: '600',
                                      textShadow:
                                        '0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                    }}
                                  >
                                    {t(v.ad?.brand)}
                                  </span>
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-serif)',
                                      fontSize: 'var(--text-md-font-size)',
                                      lineHeight: 'var(--text-md-line-height)',
                                      fontWeight: '500',
                                      textShadow:
                                        '0 1px 3px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                    }}
                                  >
                                    {t(v.ad?.line)}
                                  </span>
                                  <div data-theme="dark" style={{ display: 'flex' }}>
                                    <DS.Button variant="filled" size="sm">
                                      En savoir plus
                                    </DS.Button>
                                  </div>
                                </div>
                                <button
                                  onClick={v.ad?.skip}
                                  disabled={v.ad?.locked}
                                  style={{
                                    flex: 'none',
                                    height: '36px',
                                    padding: '0 12px',
                                    border:
                                      '1px solid color-mix(in srgb, var(--content-static-light) 50%, transparent)',
                                    borderRadius: '9999px',
                                    background: 'var(--background-scrim)',
                                    color: 'var(--content-static-light)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-sm-font-size)',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                    opacity: `${s(v.ad?.skipOpacity)}`,
                                  }}
                                >
                                  {t(v.ad?.skipLabel)}
                                </button>
                              </div>
                            </>
                          ) : null}
                          {v.hz?.hasSub ? (
                            <>
                              <span
                                style={{
                                  position: 'absolute',
                                  left: '12px',
                                  right: '12px',
                                  bottom: '12px',
                                  textAlign: 'center',
                                  padding: '2px 8px',
                                  borderRadius: '4px',
                                  background: 'var(--background-scrim)',
                                  fontSize: 'var(--text-sm-font-size)',
                                  lineHeight: 'var(--text-sm-line-height)',
                                  fontWeight: '500',
                                }}
                              >
                                {t(v.hz?.sub)}
                              </span>
                            </>
                          ) : null}
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '0 12px',
                            height: '24px',
                            opacity: `${s(v.ctrlOp)}`,
                            transition: 'opacity .2s',
                            pointerEvents: `${s(v.ctrlPe)}`,
                          }}
                        >
                          <DS.Glyph name="Pause" size="24" />
                          <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500', width: '40px' }}>
                            {t(v.hz?.elapsed)}
                          </span>
                          <div
                            aria-hidden="true"
                            style={{
                              flex: '1',
                              height: '4px',
                              borderRadius: '9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                            }}
                          >
                            <div
                              style={{
                                height: '4px',
                                borderRadius: '9999px',
                                width: `${s(v.hz?.pct)}`,
                                background: 'var(--background-primary-enable)',
                              }}
                            />
                          </div>
                          <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500' }}>
                            {t(v.hz?.total)}
                          </span>
                        </div>
                        <div style={{ padding: '4px 16px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <span
                            style={{
                              fontSize: 'var(--text-sm-font-size)',
                              lineHeight: 'var(--text-sm-line-height)',
                              opacity: '.8',
                            }}
                          >
                            {t(v.rotateHint)}
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '10px',
                          bottom: '48px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px',
                          color: 'var(--content-static-light)',
                        }}
                      >
                        <button
                          aria-label="Partager"
                          title="Partager"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Share" size="24" />
                        </button>
                        <button
                          aria-label="Regarder plus tard"
                          title="Regarder plus tard"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Save" size="24" />
                        </button>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          left: '16px',
                          bottom: '56px',
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '8px',
                        }}
                      >
                        <DS.Button variant="filled" size="sm" onClick={v.backToShort}>
                          Voir le format court · {t(v.hz?.shortDur)}
                        </DS.Button>
                        {v.hz?.hasLong ? (
                          <>
                            <span className="lt-lightbtn" style={{ display: 'flex' }}>
                              <DS.Button variant="secondary" size="sm" onClick={v.hz?.openLong}>
                                Grand format
                              </DS.Button>
                            </span>
                          </>
                        ) : null}
                        <span data-theme="dark" className="lt-lightbtn" style={{ display: 'flex' }}>
                          <DS.Button variant="secondary" size="sm" onClick={v.hz?.readArt}>
                            Lire l’article
                          </DS.Button>
                        </span>
                      </div>
                      <div
                        className="lt-ui"
                        style={{
                          position: 'absolute',
                          zIndex: '5',
                          left: '8px',
                          right: '8px',
                          top: `${s(v.chromeTop)}px`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <button
                          onClick={v.openCats}
                          aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                          title="Toutes les vidéos"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 640 640" fill="currentColor">
                            <path d="M320 128C426 128 512 214 512 320C512 426 426 512 320 512C254.8 512 197.1 479.5 162.4 429.7C152.3 415.2 132.3 411.7 117.8 421.8C103.3 431.9 99.8 451.9 109.9 466.4C156.1 532.6 233 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C234.3 64 158.5 106.1 112 170.7L112 144C112 126.3 97.7 112 80 112C62.3 112 48 126.3 48 144L48 256C48 273.7 62.3 288 80 288L104.6 288C105.1 288 105.6 288 106.1 288L192.1 288C209.8 288 224.1 273.7 224.1 256C224.1 238.3 209.8 224 192.1 224L153.8 224C186.9 166.6 249 128 320 128zM344 216C344 202.7 333.3 192 320 192C306.7 192 296 202.7 296 216L296 320C296 326.4 298.5 332.5 303 337L375 409C384.4 418.4 399.6 418.4 408.9 409C418.2 399.6 418.3 384.4 408.9 375.1L343.9 310.1L343.9 216z" />
                          </svg>
                        </button>
                        <span style={{ flex: '1' }} />
                        {v.isDeskDev ? (
                          <>
                            <button
                              onClick={v.toggleFs}
                              aria-label="Plein écran"
                              title="Plein écran (Échap pour quitter)"
                              style={{
                                width: '44px',
                                height: '44px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'transparent',
                                color: 'var(--content-static-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                              }}
                            >
                              <DS.Glyph name="Expand" size="22" />
                            </button>
                          </>
                        ) : null}
                        <button
                          onClick={v.toggleMute}
                          aria-label={v.muteLabel}
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {v.muted ? (
                            <>
                              <DS.Glyph name="Mute" size="24" />
                            </>
                          ) : null}
                          {v.unmuted ? (
                            <>
                              <DS.Glyph name="Volume" size="24" />
                            </>
                          ) : null}
                        </button>
                        <button
                          onClick={v.goHome}
                          aria-label="Fermer et revenir à l’accueil"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Close" size="24" />
                        </button>
                      </div>
                      {v.sheet ? (
                        <>
                          <button
                            onClick={v.closeCats}
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            aria-label="Fermer le sommaire"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              zIndex: '7',
                              border: '0',
                              padding: '0',
                              background: 'transparent',
                              cursor: 'default',
                            }}
                          />
                          <div
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            onWheel={v.stop}
                            className="lt-rail-in"
                            role="navigation"
                            aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                            style={{
                              position: 'absolute',
                              zIndex: '8',
                              top: `${s(v.railTop)}px`,
                              left: '0',
                              bottom: `${s(v.railBot)}px`,
                              width: '156px',
                              display: 'flex',
                              flexDirection: 'column',
                              background:
                                'linear-gradient(90deg, color-mix(in srgb, var(--background-static-dark-raised) 80%, transparent) 0%, color-mix(in srgb, var(--background-static-dark-raised) 50%, transparent) 60%, transparent 100%)',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0 8px 8px 16px',
                                minHeight: '28px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '700',
                                  letterSpacing: '.09em',
                                  textTransform: 'uppercase',
                                  whiteSpace: 'nowrap',
                                  color: 'var(--content-static-light)',
                                  opacity: '.78',
                                }}
                              >
                                En continu
                              </span>
                            </div>
                            <div
                              className="lt-railsc"
                              style={{
                                flex: '1',
                                minHeight: '0',
                                overflowY: 'auto',
                                overscrollBehavior: 'contain',
                                scrollbarWidth: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                padding: '10px 8px 10px 16px',
                                WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                                maskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                              }}
                            >
                              {(v.cats || []).map((c84, i84) => (
                                <Fragment key={i84}>
                                  {c84?.newDay ? (
                                    <>
                                      <span
                                        style={{
                                          flex: 'none',
                                          marginTop: '8px',
                                          paddingLeft: '2px',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '700',
                                          letterSpacing: '.1em',
                                          textTransform: 'uppercase',
                                          color: 'var(--content-static-light)',
                                          opacity: '.7',
                                        }}
                                      >
                                        {t(c84?.dayLabel)}
                                      </span>
                                    </>
                                  ) : null}
                                  <button
                                    onClick={c84?.pick}
                                    aria-label={c84?.aria}
                                    aria-current={c84?.current}
                                    title={c84?.name}
                                    style={{
                                      flex: 'none',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      minHeight: '28px',
                                      padding: '0',
                                      border: '0',
                                      background: 'transparent',
                                      cursor: 'pointer',
                                      fontFamily: 'var(--font-sans)',
                                      textAlign: 'left',
                                    }}
                                  >
                                    <span
                                      style={{
                                        flex: 'none',
                                        display: 'block',
                                        width: `${s(c84?.tw)}`,
                                        height: `${s(c84?.th)}`,
                                        borderRadius: '2px',
                                        background: `${s(c84?.tc)}`,
                                        transition: 'height .2s ease',
                                      }}
                                    />
                                    <span
                                      style={{
                                        fontSize: `${s(c84?.fs)}`,
                                        lineHeight: '18px',
                                        fontWeight: `${s(c84?.fw)}`,
                                        letterSpacing: '.04em',
                                        color: `${s(c84?.fg)}`,
                                        background: `${s(c84?.bg)}`,
                                        borderRadius: '11px',
                                        padding: `${s(c84?.pad)}`,
                                        transition: 'all .2s ease',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {t(c84?.time)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isHorizLand ? (
                  <>
                    <div
                      data-hzroot="1"
                      onPointerDown={v.onDown}
                      onPointerUp={v.onUp}
                      onWheel={v.onWheel}
                      className={v.hzOpen}
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '50',
                        touchAction: 'none',
                        userSelect: 'none',
                        background: 'var(--background-static-dark-raised)',
                        overflow: 'hidden',
                      }}
                    >
                      <div className={v.hzAnim} style={{ position: 'absolute', inset: '0' }}>
                        {v.hz?.isSprite ? (
                          <>
                            <div
                              style={{
                                position: 'absolute',
                                left: '0',
                                right: '0',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                aspectRatio: '16 / 9',
                                overflow: 'hidden',
                              }}
                            >
                              <div className="lt-kb" style={{ position: 'absolute', inset: '0' }}>
                                <img
                                  src={v.hz?.img}
                                  alt=""
                                  style={{
                                    position: 'absolute',
                                    width: '800%',
                                    height: '800%',
                                    maxWidth: 'none',
                                    left: `${s(v.hz?.sx)}`,
                                    top: `${s(v.hz?.sy)}`,
                                  }}
                                />
                              </div>
                            </div>
                          </>
                        ) : null}
                        {v.hz?.isImg ? (
                          <>
                            <img
                              src={v.hz?.img}
                              alt=""
                              className="lt-kb"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                              }}
                            />
                          </>
                        ) : null}
                        {v.hz?.isGta ? (
                          <>
                            <video
                              data-hz="1"
                              src={v.hz?.clipH}
                              autoPlay
                              loop
                              playsInline
                              muted
                              preload="auto"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                background: 'var(--background-static-dark-raised)',
                              }}
                            />
                          </>
                        ) : null}
                        {v.ad?.on ? (
                          <>
                            <div
                              role="region"
                              aria-label="Publicité"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                overflow: 'hidden',
                                background: 'var(--background-static-dark-raised)',
                              }}
                            >
                              <img
                                src={v.ad?.img}
                                alt=""
                                className="lt-kb"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                }}
                              />
                            </div>
                          </>
                        ) : null}
                      </div>
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: '0',
                          background:
                            'linear-gradient(180deg, color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent) 0%, transparent 30%, transparent 60%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                        }}
                      />
                      {v.ad?.on ? (
                        <>
                          <div
                            style={{
                              position: 'absolute',
                              zIndex: '7',
                              top: '56px',
                              left: '56px',
                              right: '64px',
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '10px',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            <div
                              style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}
                            >
                              <span
                                style={{
                                  alignSelf: 'flex-start',
                                  height: '22px',
                                  padding: '0 8px',
                                  borderRadius: '4px',
                                  background: 'var(--background-scrim)',
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '700',
                                  letterSpacing: '.06em',
                                }}
                              >
                                PUBLICITÉ · {t(v.ad?.left)}
                              </span>
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '600',
                                  textShadow:
                                    '0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                }}
                              >
                                {t(v.ad?.brand)}
                              </span>
                              <span
                                style={{
                                  fontFamily: 'var(--font-serif)',
                                  fontSize: 'var(--text-lg-font-size)',
                                  lineHeight: 'var(--text-lg-line-height)',
                                  fontWeight: '500',
                                  textShadow:
                                    '0 1px 3px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                }}
                              >
                                {t(v.ad?.line)}
                              </span>
                              <div data-theme="dark" style={{ display: 'flex' }}>
                                <DS.Button variant="filled" size="sm">
                                  En savoir plus
                                </DS.Button>
                              </div>
                            </div>
                            <button
                              onClick={v.ad?.skip}
                              disabled={v.ad?.locked}
                              style={{
                                flex: 'none',
                                height: '36px',
                                padding: '0 12px',
                                border: '1px solid color-mix(in srgb, var(--content-static-light) 50%, transparent)',
                                borderRadius: '9999px',
                                background: 'var(--background-scrim)',
                                color: 'var(--content-static-light)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-sm-font-size)',
                                fontWeight: '500',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                opacity: `${s(v.ad?.skipOpacity)}`,
                              }}
                            >
                              {t(v.ad?.skipLabel)}
                            </button>
                          </div>
                        </>
                      ) : null}
                      {v.hz?.hasSub ? (
                        <>
                          <span
                            data-hzsub="1"
                            style={{
                              position: 'absolute',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              bottom: '120px',
                              maxWidth: '70%',
                              textAlign: 'center',
                              padding: '4px 12px',
                              borderRadius: '4px',
                              background: 'var(--background-scrim)',
                              color: 'var(--content-static-light)',
                              fontSize: 'var(--text-md-font-size)',
                              lineHeight: 'var(--text-md-line-height)',
                              fontWeight: '500',
                            }}
                          >
                            {t(v.hz?.sub)}
                          </span>
                        </>
                      ) : null}
                      <div
                        className="lt-ui"
                        style={{
                          position: 'absolute',
                          right: '8px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px',
                          color: 'var(--content-static-light)',
                        }}
                      >
                        <button
                          aria-label="Partager"
                          title="Partager"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Share" size="24" />
                        </button>
                        <button
                          aria-label="Regarder plus tard"
                          title="Regarder plus tard"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Save" size="24" />
                        </button>
                      </div>
                      <div
                        className="lt-ui"
                        style={{
                          position: 'absolute',
                          left: '56px',
                          bottom: `${s(v.hzBtnB)}px`,
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '8px',
                          transition: 'bottom .2s ease',
                        }}
                      >
                        <DS.Button variant="filled" size="sm" onClick={v.backToShort}>
                          Voir le format court · {t(v.hz?.shortDur)}
                        </DS.Button>
                        {v.hz?.hasLong ? (
                          <>
                            <span className="lt-lightbtn" style={{ display: 'flex' }}>
                              <DS.Button variant="secondary" size="sm" onClick={v.hz?.openLong}>
                                Grand format
                              </DS.Button>
                            </span>
                          </>
                        ) : null}
                        <span data-theme="dark" className="lt-lightbtn" style={{ display: 'flex' }}>
                          <DS.Button variant="secondary" size="sm" onClick={v.hz?.readArt}>
                            Lire l’article
                          </DS.Button>
                        </span>
                      </div>
                      <div
                        className="lt-ui"
                        style={{
                          position: 'absolute',
                          left: '56px',
                          right: '56px',
                          bottom: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          color: 'var(--content-static-light)',
                          opacity: `${s(v.ctrlOp)}`,
                          transition: 'opacity .2s',
                          pointerEvents: `${s(v.ctrlPe)}`,
                        }}
                      >
                        <button
                          aria-label="Pause"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <DS.Glyph name="Pause" size="24" />
                        </button>
                        <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500', width: '40px' }}>
                          {t(v.hz?.elapsed)}
                        </span>
                        <div
                          aria-hidden="true"
                          style={{
                            flex: '1',
                            height: '4px',
                            borderRadius: '9999px',
                            background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                          }}
                        >
                          <div
                            style={{
                              height: '4px',
                              borderRadius: '9999px',
                              width: `${s(v.hz?.pct)}`,
                              background: 'var(--background-primary-enable)',
                            }}
                          />
                        </div>
                        <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500' }}>
                          {t(v.hz?.total)}
                        </span>
                        <span
                          style={{
                            height: '24px',
                            padding: '0 6px',
                            border: '1.5px solid currentColor',
                            borderRadius: '4px',
                            fontSize: 'var(--text-xs-font-size)',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          CC
                        </span>
                      </div>
                      <div
                        className="lt-ui"
                        style={{
                          position: 'absolute',
                          zIndex: '5',
                          left: '48px',
                          right: '48px',
                          top: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <button
                          onClick={v.openCats}
                          aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                          title="Toutes les vidéos"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 640 640" fill="currentColor">
                            <path d="M320 128C426 128 512 214 512 320C512 426 426 512 320 512C254.8 512 197.1 479.5 162.4 429.7C152.3 415.2 132.3 411.7 117.8 421.8C103.3 431.9 99.8 451.9 109.9 466.4C156.1 532.6 233 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C234.3 64 158.5 106.1 112 170.7L112 144C112 126.3 97.7 112 80 112C62.3 112 48 126.3 48 144L48 256C48 273.7 62.3 288 80 288L104.6 288C105.1 288 105.6 288 106.1 288L192.1 288C209.8 288 224.1 273.7 224.1 256C224.1 238.3 209.8 224 192.1 224L153.8 224C186.9 166.6 249 128 320 128zM344 216C344 202.7 333.3 192 320 192C306.7 192 296 202.7 296 216L296 320C296 326.4 298.5 332.5 303 337L375 409C384.4 418.4 399.6 418.4 408.9 409C418.2 399.6 418.3 384.4 408.9 375.1L343.9 310.1L343.9 216z" />
                          </svg>
                        </button>
                        <span style={{ flex: '1' }} />
                        {v.isDeskDev ? (
                          <>
                            <button
                              onClick={v.toggleFs}
                              aria-label="Plein écran"
                              title="Plein écran (Échap pour quitter)"
                              style={{
                                width: '44px',
                                height: '44px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'transparent',
                                color: 'var(--content-static-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                              }}
                            >
                              <DS.Glyph name="Expand" size="22" />
                            </button>
                          </>
                        ) : null}
                        <button
                          onClick={v.toggleMute}
                          aria-label={v.muteLabel}
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {v.muted ? (
                            <>
                              <DS.Glyph name="Mute" size="24" />
                            </>
                          ) : null}
                          {v.unmuted ? (
                            <>
                              <DS.Glyph name="Volume" size="24" />
                            </>
                          ) : null}
                        </button>
                        <button
                          onClick={v.goHome}
                          aria-label="Fermer et revenir à l’accueil"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Close" size="24" />
                        </button>
                      </div>
                      {v.sheet ? (
                        <>
                          <button
                            onClick={v.closeCats}
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            aria-label="Fermer le sommaire"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              zIndex: '7',
                              border: '0',
                              padding: '0',
                              background: 'transparent',
                              cursor: 'default',
                            }}
                          />
                          <div
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            onWheel={v.stop}
                            className="lt-rail-in"
                            role="navigation"
                            aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                            style={{
                              position: 'absolute',
                              zIndex: '8',
                              top: `${s(v.railTop)}px`,
                              left: '0',
                              bottom: `${s(v.railBot)}px`,
                              width: '156px',
                              display: 'flex',
                              flexDirection: 'column',
                              background:
                                'linear-gradient(90deg, color-mix(in srgb, var(--background-static-dark-raised) 80%, transparent) 0%, color-mix(in srgb, var(--background-static-dark-raised) 50%, transparent) 60%, transparent 100%)',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0 8px 8px 16px',
                                minHeight: '28px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '700',
                                  letterSpacing: '.09em',
                                  textTransform: 'uppercase',
                                  whiteSpace: 'nowrap',
                                  color: 'var(--content-static-light)',
                                  opacity: '.78',
                                }}
                              >
                                En continu
                              </span>
                            </div>
                            <div
                              className="lt-railsc"
                              style={{
                                flex: '1',
                                minHeight: '0',
                                overflowY: 'auto',
                                overscrollBehavior: 'contain',
                                scrollbarWidth: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                padding: '10px 8px 10px 16px',
                                WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                                maskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                              }}
                            >
                              {(v.cats || []).map((c85, i85) => (
                                <Fragment key={i85}>
                                  {c85?.newDay ? (
                                    <>
                                      <span
                                        style={{
                                          flex: 'none',
                                          marginTop: '8px',
                                          paddingLeft: '2px',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '700',
                                          letterSpacing: '.1em',
                                          textTransform: 'uppercase',
                                          color: 'var(--content-static-light)',
                                          opacity: '.7',
                                        }}
                                      >
                                        {t(c85?.dayLabel)}
                                      </span>
                                    </>
                                  ) : null}
                                  <button
                                    onClick={c85?.pick}
                                    aria-label={c85?.aria}
                                    aria-current={c85?.current}
                                    title={c85?.name}
                                    style={{
                                      flex: 'none',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      minHeight: '28px',
                                      padding: '0',
                                      border: '0',
                                      background: 'transparent',
                                      cursor: 'pointer',
                                      fontFamily: 'var(--font-sans)',
                                      textAlign: 'left',
                                    }}
                                  >
                                    <span
                                      style={{
                                        flex: 'none',
                                        display: 'block',
                                        width: `${s(c85?.tw)}`,
                                        height: `${s(c85?.th)}`,
                                        borderRadius: '2px',
                                        background: `${s(c85?.tc)}`,
                                        transition: 'height .2s ease',
                                      }}
                                    />
                                    <span
                                      style={{
                                        fontSize: `${s(c85?.fs)}`,
                                        lineHeight: '18px',
                                        fontWeight: `${s(c85?.fw)}`,
                                        letterSpacing: '.04em',
                                        color: `${s(c85?.fg)}`,
                                        background: `${s(c85?.bg)}`,
                                        borderRadius: '11px',
                                        padding: `${s(c85?.pad)}`,
                                        transition: 'all .2s ease',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {t(c85?.time)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : null}
                    </div>
                    {v.hzArrows ? (
                      <>
                        <div
                          style={{
                            position: 'absolute',
                            zIndex: '51',
                            left: 'calc(50% + 548px)',
                            top: '320px',
                            transform: 'translateY(-50%)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                          }}
                        >
                          <button
                            onClick={v.goPrev}
                            aria-label="Vidéo précédente"
                            title="Vidéo précédente (↑)"
                            style={{
                              width: '52px',
                              height: '52px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 16%, transparent)',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <DS.Glyph name="ArrowUp" size="22" />
                          </button>
                          <button
                            onClick={v.goNext}
                            aria-label="Vidéo suivante"
                            title="Vidéo suivante (↓)"
                            style={{
                              width: '52px',
                              height: '52px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 16%, transparent)',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <DS.Glyph name="ArrowDown" size="22" />
                          </button>
                        </div>
                      </>
                    ) : null}
                  </>
                ) : null}
                {v.isLongLandscape ? (
                  <>
                    <div
                      data-longwrap="1"
                      style={{
                        position: 'relative',
                        flex: '1',
                        minHeight: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        overflowY: `${s(v.longOv)}`,
                        scrollbarWidth: 'none',
                        background: `${s(v.longBg)}`,
                      }}
                    >
                      {v.longSide ? (
                        <>
                          <div style={{ flex: 'none', width: '1040px', margin: '20px auto 12px' }}>
                            <button
                              onClick={v.backFromLong}
                              style={{
                                height: '36px',
                                padding: '0 14px 0 8px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
                                color: 'var(--content-static-light)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-sm-font-size)',
                                fontWeight: '500',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                cursor: 'pointer',
                              }}
                            >
                              <DS.Glyph name="ChevronLeft" size="18" />
                              Retour
                            </button>
                          </div>
                        </>
                      ) : null}
                      <div
                        data-longroot="1"
                        style={{
                          position: 'relative',
                          flex: '1',
                          background: 'var(--background-static-dark-raised)',
                          overflow: 'hidden',
                        }}
                      >
                        <img
                          src={v.long?.img}
                          alt=""
                          className="lt-kb"
                          style={{
                            position: 'absolute',
                            inset: '0',
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                        {v.longHasClip ? (
                          <>
                            <video
                              data-hz="1"
                              src={v.longClip}
                              autoPlay
                              loop
                              playsInline
                              muted
                              preload="auto"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                background: 'var(--background-static-dark-raised)',
                              }}
                            />
                          </>
                        ) : null}
                        <div
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            inset: '0',
                            background:
                              'linear-gradient(180deg, color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent) 0%, transparent 30%, transparent 60%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                          }}
                        />
                        <div
                          className="lt-ui"
                          style={{
                            position: 'absolute',
                            right: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '12px',
                            color: 'var(--content-static-light)',
                          }}
                        >
                          <button
                            aria-label="Partager"
                            title="Partager"
                            style={{
                              width: '44px',
                              height: '44px',
                              padding: '0',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'transparent',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <DS.Glyph name="Share" size="24" />
                          </button>
                          <button
                            aria-label="Regarder plus tard"
                            title="Regarder plus tard"
                            style={{
                              width: '44px',
                              height: '44px',
                              padding: '0',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'transparent',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <DS.Glyph name="Save" size="24" />
                          </button>
                        </div>
                        <div
                          className="lt-ui lt-longtop"
                          style={{
                            position: 'absolute',
                            left: '16px',
                            right: '56px',
                            top: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: 'var(--content-static-light)',
                          }}
                        >
                          <button
                            data-lback="1"
                            onClick={v.backFromLong}
                            aria-label="Retour"
                            style={{
                              flex: 'none',
                              width: '44px',
                              height: '44px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'var(--background-scrim)',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <DS.Glyph name="ArrowLeft" size="22" />
                          </button>
                          <div className="lt-longtitle" style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                            <span
                              style={{
                                fontSize: 'var(--text-xs-font-size)',
                                lineHeight: 'var(--text-xs-line-height)',
                                fontWeight: '600',
                                letterSpacing: '.04em',
                              }}
                            >
                              GRAND FORMAT · {t(v.long?.rub)}
                            </span>
                            <span
                              style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: 'var(--text-xl-font-size)',
                                lineHeight: 'var(--text-xl-line-height)',
                                fontWeight: '500',
                              }}
                            >
                              {t(v.long?.title)}
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            {v.isDeskDev ? (
                              <>
                                <button
                                  onClick={v.toggleFs}
                                  aria-label="Plein écran"
                                  title="Plein écran (Échap pour quitter)"
                                  style={{
                                    width: '44px',
                                    height: '44px',
                                    border: '0',
                                    borderRadius: '9999px',
                                    background: 'transparent',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <DS.Glyph name="Expand" size="22" />
                                </button>
                              </>
                            ) : null}
                            <button
                              data-lra="1"
                              onClick={v.longReadArt}
                              style={{
                                height: '36px',
                                padding: '0 14px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'var(--background-base-enable)',
                                color: 'var(--content-base-enable)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-sm-font-size)',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              Lire l’article
                            </button>
                            <button
                              data-unrot="1"
                              onClick={v.unrotate}
                              style={{
                                height: '36px',
                                padding: '0 14px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'var(--background-scrim)',
                                color: 'var(--content-static-light)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-sm-font-size)',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              Revenir en portrait
                            </button>
                          </div>
                        </div>
                        {v.longHasSub ? (
                          <>
                            <span
                              style={{
                                position: 'absolute',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                bottom: '76px',
                                padding: '4px 12px',
                                borderRadius: '4px',
                                background: 'var(--background-scrim)',
                                color: 'var(--content-static-light)',
                                fontSize: 'var(--text-lg-font-size)',
                                lineHeight: 'var(--text-lg-line-height)',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {t(v.longSub)}
                            </span>
                          </>
                        ) : null}
                        <div
                          className="lt-ui"
                          style={{
                            position: 'absolute',
                            left: '56px',
                            right: '56px',
                            bottom: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            color: 'var(--content-static-light)',
                          }}
                        >
                          <button
                            aria-label="Pause"
                            style={{
                              width: '44px',
                              height: '44px',
                              border: '0',
                              background: 'transparent',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <DS.Glyph name="Pause" size="24" />
                          </button>
                          <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500', width: '40px' }}>
                            {t(v.longElapsed)}
                          </span>
                          <div
                            data-scrub="1"
                            data-long="1"
                            role="slider"
                            aria-label="Progression du grand format"
                            className="lt-segbar"
                            style={{
                              position: 'relative',
                              flex: '1',
                              height: '36px',
                              display: 'flex',
                              gap: '3px',
                              alignItems: 'center',
                            }}
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                position: 'absolute',
                                zIndex: '2',
                                top: '50%',
                                left: `${s(v.longPct)}`,
                                width: '16px',
                                height: '16px',
                                margin: '-8px 0 0 -8px',
                                borderRadius: '50%',
                                background: 'var(--content-static-light)',
                                boxShadow:
                                  '0 1px 3px color-mix(in srgb, var(--background-static-dark-raised) 40%, transparent)',
                                pointerEvents: 'none',
                              }}
                            />
                            <span
                              style={{
                                position: 'absolute',
                                left: '0',
                                bottom: '30px',
                                fontSize: 'var(--text-sm-font-size)',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {t(v.longCurCh)}
                            </span>
                            {(v.longChaps || []).map((ch86, i86) => (
                              <Fragment key={i86}>
                                <button
                                  onClick={ch86?.go}
                                  aria-label={ch86?.aria}
                                  title={ch86?.label}
                                  style={{
                                    flex: `${s(ch86?.grow)} 1 0`,
                                    height: '24px',
                                    padding: '0',
                                    border: '0',
                                    background: 'transparent',
                                    display: 'flex',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <span
                                    className="lt-seg"
                                    style={{
                                      display: 'block',
                                      width: '100%',
                                      borderRadius: '3px',
                                      overflow: 'hidden',
                                      background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                    }}
                                  >
                                    <span
                                      style={{
                                        display: 'block',
                                        height: '100%',
                                        width: `${s(ch86?.fill)}`,
                                        background: 'var(--content-static-light)',
                                      }}
                                    />
                                  </span>
                                </button>
                              </Fragment>
                            ))}
                          </div>
                          <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500' }}>
                            {t(v.long?.total)}
                          </span>
                          <button
                            onClick={v.toggleMute}
                            aria-label={v.muteLabel}
                            style={{
                              width: '44px',
                              height: '44px',
                              border: '0',
                              background: 'transparent',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            {v.muted ? (
                              <>
                                <DS.Glyph name="Mute" size="24" />
                              </>
                            ) : null}
                            {v.unmuted ? (
                              <>
                                <DS.Glyph name="Volume" size="24" />
                              </>
                            ) : null}
                          </button>
                          <span
                            style={{
                              height: '24px',
                              padding: '0 6px',
                              border: '1.5px solid currentColor',
                              borderRadius: '4px',
                              fontSize: 'var(--text-xs-font-size)',
                              fontWeight: '600',
                              display: 'flex',
                              alignItems: 'center',
                            }}
                          >
                            CC
                          </span>
                        </div>
                      </div>
                      {v.longSide ? (
                        <>
                          <div
                            style={{
                              flex: 'none',
                              width: '1040px',
                              margin: '24px auto 56px',
                              display: 'grid',
                              gridTemplateColumns: 'minmax(0,1fr) 316px',
                              gap: '32px',
                              alignItems: 'start',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <span
                                style={{
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '600',
                                  letterSpacing: '.04em',
                                  opacity: '.8',
                                }}
                              >
                                GRAND FORMAT · {t(v.long?.rub)} · {t(v.long?.dur)}
                              </span>
                              <h1
                                style={{
                                  margin: '0',
                                  fontFamily: 'var(--font-heading)',
                                  fontSize: 'var(--text-3xl-font-size)',
                                  lineHeight: 'var(--text-3xl-line-height)',
                                  fontWeight: '500',
                                }}
                              >
                                {t(v.long?.title)}
                              </h1>
                              <p
                                style={{
                                  margin: '0',
                                  fontFamily: 'var(--font-serif)',
                                  fontSize: 'var(--text-lg-font-size)',
                                  lineHeight: 'var(--text-lg-line-height)',
                                  opacity: '.85',
                                }}
                              >
                                {t(v.long?.desc)}
                              </p>
                              <div style={{ display: 'flex', paddingTop: '6px' }}>
                                <span className="lt-lightbtn" style={{ display: 'flex' }}>
                                  <DS.Button variant="secondary" size="sm" onClick={v.longReadArt}>
                                    Lire l’article
                                  </DS.Button>
                                </span>
                              </div>
                            </div>
                            <aside
                              aria-label="Chapitres"
                              style={{
                                borderRadius: '8px',
                                background: 'var(--background-static-dark-raised)',
                                fontFamily: 'var(--font-sans)',
                                overflow: 'hidden',
                              }}
                            >
                              <div
                                style={{
                                  padding: '14px 16px 8px',
                                  display: 'flex',
                                  alignItems: 'baseline',
                                  justifyContent: 'space-between',
                                }}
                              >
                                <span style={{ fontSize: 'var(--text-md-font-size)', fontWeight: '600' }}>
                                  Chapitres
                                </span>
                                <span style={{ fontSize: 'var(--text-xs-font-size)', opacity: '.7' }}>
                                  {t(v.long?.total)}
                                </span>
                              </div>
                              {(v.longChaps || []).map((ch87, i87) => (
                                <Fragment key={i87}>
                                  <button
                                    onClick={ch87?.go}
                                    aria-label={ch87?.aria}
                                    aria-current={ch87?.on}
                                    style={{
                                      width: '100%',
                                      display: 'flex',
                                      gap: '12px',
                                      alignItems: 'center',
                                      padding: '12px 16px',
                                      border: '0',
                                      borderLeft: `3px solid ${s(ch87?.mark)}`,
                                      background: `${s(ch87?.bgD)}`,
                                      color: 'var(--content-static-light)',
                                      fontFamily: 'var(--font-sans)',
                                      textAlign: 'left',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    <span
                                      style={{
                                        width: '44px',
                                        fontSize: 'var(--text-xs-font-size)',
                                        opacity: '.7',
                                        fontVariantNumeric: 'tabular-nums',
                                      }}
                                    >
                                      {t(ch87?.t)}
                                    </span>
                                    <span
                                      style={{
                                        flex: '1',
                                        fontSize: 'var(--text-sm-font-size)',
                                        lineHeight: 'var(--text-sm-line-height)',
                                        fontWeight: `${s(ch87?.weight)}`,
                                      }}
                                    >
                                      {t(ch87?.label)}
                                    </span>
                                    <DS.Glyph name={ch87?.icon} size="16" />
                                  </button>
                                </Fragment>
                              ))}
                            </aside>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isCatalog ? (
                  <>
                    <div
                      style={{
                        flex: '1',
                        minHeight: '0',
                        overflowY: 'auto',
                        scrollbarWidth: 'none',
                        background: 'var(--background-page-base)',
                        paddingTop: '54px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 8px 8px 16px' }}>
                        <h1
                          style={{
                            flex: '1',
                            margin: '0',
                            fontSize: 'var(--text-3xl-font-size)',
                            lineHeight: 'var(--text-3xl-line-height)',
                            fontWeight: '500',
                          }}
                        >
                          Vidéos
                        </h1>
                        <button
                          onClick={v.goVideoTab}
                          style={{
                            height: '44px',
                            padding: '0 12px',
                            border: '0',
                            background: 'transparent',
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'var(--text-sm-font-size)',
                            fontWeight: '500',
                            color: 'var(--content-base-enable)',
                            textDecoration: 'underline',
                            cursor: 'pointer',
                          }}
                        >
                          Vidéo du jour
                        </button>
                      </div>
                      <p
                        style={{
                          margin: '0',
                          padding: '0 16px 8px',
                          fontSize: 'var(--text-sm-font-size)',
                          lineHeight: 'var(--text-sm-line-height)',
                          color: 'var(--content-secondary-enable)',
                        }}
                      >
                        Classées par format
                      </p>
                      {(v.catalog || []).map((sec88, i88) => (
                        <Fragment key={i88}>
                          <section
                            style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px 0 8px' }}
                          >
                            <div
                              style={{
                                margin: '0 16px',
                                paddingTop: '8px',
                                borderTop: '1px solid var(--border-base-enable)',
                                display: 'flex',
                                alignItems: 'baseline',
                                justifyContent: 'space-between',
                              }}
                            >
                              <h2
                                style={{
                                  margin: '0',
                                  fontSize: 'var(--text-xl-font-size)',
                                  lineHeight: 'var(--text-xl-line-height)',
                                  fontWeight: '500',
                                }}
                              >
                                {t(sec88?.name)}
                              </h2>
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                {t(sec88?.hint)}
                              </span>
                            </div>
                            <div
                              style={{
                                display: 'flex',
                                gap: '12px',
                                overflowX: 'auto',
                                padding: '0 16px',
                                scrollbarWidth: 'none',
                              }}
                            >
                              {(sec88?.items || []).map((it89, i89) => (
                                <Fragment key={i89}>
                                  <button
                                    onClick={it89?.open}
                                    style={{
                                      flex: 'none',
                                      width: `${s(sec88?.w)}px`,
                                      padding: '0',
                                      border: '0',
                                      background: 'transparent',
                                      textAlign: 'left',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '6px',
                                      cursor: 'pointer',
                                      color: 'var(--content-base-enable)',
                                    }}
                                  >
                                    <span
                                      style={{
                                        position: 'relative',
                                        display: 'block',
                                        width: `${s(sec88?.w)}px`,
                                        height: `${s(sec88?.h)}px`,
                                        borderRadius: '6px',
                                        overflow: 'hidden',
                                      }}
                                    >
                                      <img
                                        src={it89?.img}
                                        alt=""
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                      />
                                      <span
                                        style={{
                                          position: 'absolute',
                                          left: '6px',
                                          bottom: '6px',
                                          height: '22px',
                                          padding: '0 8px 0 4px',
                                          borderRadius: '9999px',
                                          background: 'var(--background-scrim)',
                                          color: 'var(--content-static-light)',
                                          fontFamily: 'var(--font-sans)',
                                          fontSize: 'var(--text-xs-font-size)',
                                          fontWeight: '500',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '2px',
                                        }}
                                      >
                                        <DS.Glyph name="Play" size="14" />
                                        {t(it89?.dur)}
                                      </span>
                                    </span>
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: 'var(--text-md-font-size)',
                                        lineHeight: 'var(--text-md-line-height)',
                                        fontWeight: '500',
                                      }}
                                    >
                                      {t(it89?.title)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </section>
                        </Fragment>
                      ))}
                      <div style={{ height: '16px' }} />
                    </div>
                  </>
                ) : null}
                {v.isPush ? (
                  <>
                    <div
                      style={{
                        position: 'relative',
                        flex: '1',
                        overflow: 'hidden',
                        background: 'var(--background-static-dark-raised)',
                      }}
                    >
                      <img
                        src="media/fab4ded07030c93dc6efd6ef2bfded0a.jpg"
                        alt=""
                        style={{
                          position: 'absolute',
                          inset: '0',
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          filter: 'blur(2px) brightness(.8)',
                        }}
                      />
                      {v.iosLock ? (
                        <>
                          <div
                            style={{
                              position: 'absolute',
                              left: '0',
                              right: '0',
                              top: '96px',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            <span
                              style={{
                                fontSize: 'var(--text-lg-font-size)',
                                lineHeight: 'var(--text-lg-line-height)',
                                fontWeight: '500',
                              }}
                            >
                              mardi 17 novembre
                            </span>
                            <span style={{ fontSize: '88px', lineHeight: '92px', fontWeight: '600' }}>16:04</span>
                          </div>
                        </>
                      ) : null}
                      {v.andLock ? (
                        <>
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              zIndex: '5',
                              left: '50%',
                              top: '12px',
                              width: '14px',
                              height: '14px',
                              marginLeft: '-7px',
                              borderRadius: '50%',
                              background: 'var(--background-static-dark)',
                            }}
                          />
                          <div
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              zIndex: '4',
                              left: '0',
                              right: '0',
                              top: '0',
                              height: '38px',
                              padding: '0 22px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              color: 'var(--content-static-light)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '500',
                            }}
                          >
                            <span>16:04</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '12px' }}>
                                <i style={{ width: '3px', height: '4px', background: 'currentColor' }} />
                                <i style={{ width: '3px', height: '7px', background: 'currentColor' }} />
                                <i style={{ width: '3px', height: '10px', background: 'currentColor' }} />
                                <i
                                  style={{ width: '3px', height: '12px', background: 'currentColor', opacity: '.4' }}
                                />
                              </span>
                              <span
                                style={{
                                  width: '20px',
                                  height: '10px',
                                  border: '1.5px solid currentColor',
                                  borderRadius: '3px',
                                  padding: '1px',
                                }}
                              >
                                <span
                                  style={{
                                    display: 'block',
                                    width: '70%',
                                    height: '100%',
                                    background: 'currentColor',
                                    borderRadius: '1px',
                                  }}
                                />
                              </span>
                              82 %
                            </span>
                          </div>
                          <div
                            style={{
                              position: 'absolute',
                              left: '28px',
                              right: '28px',
                              top: '70px',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'flex-start',
                              color: 'var(--content-static-light)',
                              fontFamily: 'var(--font-sans)',
                            }}
                          >
                            <span
                              style={{
                                fontSize: '108px',
                                lineHeight: '96px',
                                fontWeight: '400',
                                letterSpacing: '-2px',
                              }}
                            >
                              16
                            </span>
                            <span
                              style={{
                                fontSize: '108px',
                                lineHeight: '96px',
                                fontWeight: '400',
                                letterSpacing: '-2px',
                                opacity: '.85',
                              }}
                            >
                              04
                            </span>
                            <span
                              style={{
                                marginTop: '10px',
                                fontSize: 'var(--text-md-font-size)',
                                lineHeight: 'var(--text-md-line-height)',
                                fontWeight: '500',
                              }}
                            >
                              Mar. 17 nov. · 8°C
                            </span>
                          </div>
                          <div
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              left: '0',
                              right: '0',
                              bottom: '24px',
                              padding: '0 36px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            <span
                              style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '50%',
                                background: 'color-mix(in srgb, var(--background-static-dark) 45%, transparent)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                              </svg>
                            </span>
                            <span
                              style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '50%',
                                background: 'color-mix(in srgb, var(--background-static-dark) 45%, transparent)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                                <circle cx="12" cy="13" r="3.5" />
                              </svg>
                            </span>
                          </div>
                        </>
                      ) : null}
                      {v.pu?.iosCol ? (
                        <>
                          <div
                            role="button"
                            tabIndex="0"
                            onPointerDown={v.pu?.down}
                            onPointerUp={v.pu?.up}
                            onPointerLeave={v.pu?.cancel}
                            aria-label="Notification vidéo du Temps. Touchez pour ouvrir, appui long pour voir la vidéo"
                            style={{
                              position: 'absolute',
                              left: '10px',
                              right: '10px',
                              top: '300px',
                              padding: '14px',
                              borderRadius: '24px',
                              background: 'var(--background-overlay-white)',
                              backdropFilter: 'blur(24px)',
                              WebkitBackdropFilter: 'blur(24px)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '8px',
                              cursor: 'pointer',
                              color: 'var(--content-base-enable)',
                              fontFamily: 'var(--font-sans)',
                              userSelect: 'none',
                            }}
                          >
                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
                              <span
                                style={{
                                  width: '22px',
                                  height: '22px',
                                  borderRadius: '6px',
                                  background: 'var(--background-primary-enable)',
                                  color: 'var(--content-static-light)',
                                  fontFamily: 'var(--font-serif)',
                                  fontSize: 'var(--text-md-font-size)',
                                  fontWeight: '700',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                T
                              </span>
                              <span
                                style={{
                                  flex: '1',
                                  fontSize: 'var(--text-xs-font-size)',
                                  fontWeight: '600',
                                  letterSpacing: '.04em',
                                }}
                              >
                                LE TEMPS
                              </span>
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                maintenant
                              </span>
                            </span>
                            <span style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                              <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                                <span
                                  style={{
                                    fontSize: 'var(--text-md-font-size)',
                                    lineHeight: 'var(--text-md-line-height)',
                                    fontWeight: '600',
                                  }}
                                >
                                  {t(v.pu?.title)}
                                </span>
                                <span
                                  style={{
                                    fontSize: 'var(--text-sm-font-size)',
                                    lineHeight: 'var(--text-sm-line-height)',
                                  }}
                                >
                                  {t(v.pu?.body)}
                                </span>
                              </span>
                              <span
                                style={{
                                  position: 'relative',
                                  flex: 'none',
                                  width: '52px',
                                  height: '52px',
                                  borderRadius: '8px',
                                  overflow: 'hidden',
                                  background: 'var(--background-static-dark-raised)',
                                }}
                              >
                                <img
                                  src={v.pu?.still}
                                  alt=""
                                  draggable="false"
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                  }}
                                />
                                <span
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--content-static-light)',
                                  }}
                                >
                                  <DS.Glyph name="Play" size="16" />
                                </span>
                              </span>
                            </span>
                          </div>
                          <span
                            style={{
                              position: 'absolute',
                              left: '24px',
                              right: '24px',
                              bottom: '40px',
                              textAlign: 'center',
                              fontSize: 'var(--text-sm-font-size)',
                              lineHeight: 'var(--text-sm-line-height)',
                              fontWeight: '500',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            Appui long : la vidéo se lance dans la notification
                            <br />
                            Touchez : ouvre le fil vidéo
                          </span>
                        </>
                      ) : null}
                      {v.pu?.iosExp ? (
                        <>
                          <button
                            onClick={v.pu?.close}
                            aria-label="Fermer l’aperçu"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              border: '0',
                              padding: '0',
                              background: 'color-mix(in srgb, var(--background-static-dark-raised) 45%, transparent)',
                              backdropFilter: 'blur(18px)',
                              WebkitBackdropFilter: 'blur(18px)',
                              cursor: 'default',
                            }}
                          />
                          <div
                            className="lt-sheet-in"
                            style={{
                              position: 'absolute',
                              left: '10px',
                              right: '10px',
                              top: '110px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '10px',
                              fontFamily: 'var(--font-sans)',
                            }}
                          >
                            <div
                              style={{
                                borderRadius: '24px',
                                overflow: 'hidden',
                                background: 'var(--background-overlay-white)',
                                backdropFilter: 'blur(24px)',
                                WebkitBackdropFilter: 'blur(24px)',
                                color: 'var(--content-base-enable)',
                              }}
                            >
                              <div
                                onClick={v.pu?.watch}
                                style={{
                                  position: 'relative',
                                  width: '100%',
                                  aspectRatio: '16 / 9',
                                  background: 'var(--background-static-dark-raised)',
                                  cursor: 'pointer',
                                }}
                              >
                                <img
                                  src={v.pu?.still}
                                  alt=""
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                  }}
                                />
                                <video
                                  data-hz="1"
                                  src={v.pu?.clip}
                                  autoPlay
                                  loop
                                  playsInline
                                  muted
                                  preload="auto"
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                  }}
                                />
                                <span
                                  style={{
                                    position: 'absolute',
                                    left: '10px',
                                    right: '10px',
                                    bottom: '10px',
                                    textAlign: 'center',
                                    pointerEvents: 'none',
                                  }}
                                >
                                  <span
                                    style={{
                                      padding: '2px 8px',
                                      borderRadius: '4px',
                                      background: 'var(--background-scrim)',
                                      color: 'var(--content-static-light)',
                                      fontSize: 'var(--text-sm-font-size)',
                                      lineHeight: 'var(--text-sm-line-height)',
                                      fontWeight: '600',
                                      boxDecorationBreak: 'clone',
                                      WebkitBoxDecorationBreak: 'clone',
                                    }}
                                  >
                                    {t(v.pu?.sub)}
                                  </span>
                                </span>
                              </div>
                              <div
                                style={{
                                  padding: '12px 14px 14px',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '8px',
                                }}
                              >
                                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
                                  <span
                                    style={{
                                      width: '22px',
                                      height: '22px',
                                      borderRadius: '6px',
                                      background: 'var(--background-primary-enable)',
                                      color: 'var(--content-static-light)',
                                      fontFamily: 'var(--font-serif)',
                                      fontSize: 'var(--text-md-font-size)',
                                      fontWeight: '700',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}
                                  >
                                    T
                                  </span>
                                  <span
                                    style={{
                                      flex: '1',
                                      fontSize: 'var(--text-xs-font-size)',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                    }}
                                  >
                                    LE TEMPS
                                  </span>
                                  <span
                                    style={{
                                      fontSize: 'var(--text-xs-font-size)',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    maintenant
                                  </span>
                                </span>
                                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                                  <span
                                    style={{
                                      fontSize: 'var(--text-md-font-size)',
                                      lineHeight: 'var(--text-md-line-height)',
                                      fontWeight: '600',
                                    }}
                                  >
                                    {t(v.pu?.title)}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: 'var(--text-sm-font-size)',
                                      lineHeight: 'var(--text-sm-line-height)',
                                    }}
                                  >
                                    {t(v.pu?.body)}
                                  </span>
                                </span>
                              </div>
                            </div>
                            <div
                              style={{
                                borderRadius: '16px',
                                overflow: 'hidden',
                                background: 'var(--background-overlay-white)',
                                backdropFilter: 'blur(24px)',
                                WebkitBackdropFilter: 'blur(24px)',
                              }}
                            >
                              <button
                                onClick={v.pu?.watch}
                                style={{
                                  width: '100%',
                                  height: '48px',
                                  padding: '0 16px',
                                  border: '0',
                                  borderBottom: '1px solid var(--border-secondary-enable)',
                                  background: 'transparent',
                                  color: 'var(--content-base-enable)',
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: 'var(--text-md-font-size)',
                                  textAlign: 'left',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  cursor: 'pointer',
                                }}
                              >
                                Regarder la vidéo
                              </button>
                              <button
                                onClick={v.pu?.read}
                                style={{
                                  width: '100%',
                                  height: '48px',
                                  padding: '0 16px',
                                  border: '0',
                                  borderBottom: '1px solid var(--border-secondary-enable)',
                                  background: 'transparent',
                                  color: 'var(--content-base-enable)',
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: 'var(--text-md-font-size)',
                                  textAlign: 'left',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  cursor: 'pointer',
                                }}
                              >
                                Lire l’article
                              </button>
                              <button
                                onClick={v.pu?.close}
                                style={{
                                  width: '100%',
                                  height: '48px',
                                  padding: '0 16px',
                                  border: '0',
                                  background: 'transparent',
                                  color: 'var(--content-base-enable)',
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: 'var(--text-md-font-size)',
                                  textAlign: 'left',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  cursor: 'pointer',
                                }}
                              >
                                Plus tard
                              </button>
                            </div>
                            <span
                              style={{
                                textAlign: 'center',
                                fontSize: 'var(--text-xs-font-size)',
                                lineHeight: 'var(--text-xs-line-height)',
                                color: 'var(--content-static-light)',
                                opacity: '.85',
                              }}
                            >
                              iOS : clip MP4 muet (≤ 5 Mo conseillé), sous-titres incrustés, lu dans la notification
                              dépliée
                            </span>
                          </div>
                        </>
                      ) : null}
                      {v.pu?.android ? (
                        <>
                          <div
                            className="lt-sheet-in"
                            style={{
                              position: 'absolute',
                              left: '10px',
                              right: '10px',
                              top: '330px',
                              padding: '14px 16px',
                              borderRadius: '28px',
                              background: 'var(--background-base-enable)',
                              color: 'var(--content-base-enable)',
                              fontFamily: 'var(--font-sans)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '10px',
                              boxShadow: 'var(--shadow-2xl)',
                            }}
                          >
                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span
                                style={{
                                  width: '20px',
                                  height: '20px',
                                  borderRadius: '50%',
                                  background: 'var(--background-primary-enable)',
                                  color: 'var(--content-static-light)',
                                  fontFamily: 'var(--font-serif)',
                                  fontSize: 'var(--text-xs-font-size)',
                                  fontWeight: '700',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                T
                              </span>
                              <span
                                style={{
                                  flex: '1',
                                  fontSize: 'var(--text-xs-font-size)',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                Le Temps · maintenant
                              </span>
                              <button
                                onClick={v.pu?.toggle}
                                aria-label={v.pu?.toggleLabel}
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  border: '0',
                                  borderRadius: '9999px',
                                  background: 'var(--background-secondary-enable)',
                                  color: 'var(--content-base-enable)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <DS.Glyph name={v.pu?.chev} size="16" />
                              </button>
                            </span>
                            <div
                              onClick={v.pu?.watch}
                              style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer' }}
                            >
                              <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                                <span
                                  style={{
                                    fontSize: 'var(--text-md-font-size)',
                                    lineHeight: 'var(--text-md-line-height)',
                                    fontWeight: '600',
                                  }}
                                >
                                  {t(v.pu?.title)}
                                </span>
                                <span
                                  style={{
                                    fontSize: 'var(--text-sm-font-size)',
                                    lineHeight: 'var(--text-sm-line-height)',
                                  }}
                                >
                                  {t(v.pu?.body)}
                                </span>
                              </span>
                              {v.pu?.andCol ? (
                                <>
                                  <img
                                    src={v.pu?.still}
                                    alt=""
                                    style={{
                                      flex: 'none',
                                      width: '48px',
                                      height: '48px',
                                      borderRadius: '8px',
                                      objectFit: 'cover',
                                    }}
                                  />
                                </>
                              ) : null}
                            </div>
                            {v.pu?.andExp ? (
                              <>
                                <div
                                  onClick={v.pu?.watch}
                                  style={{
                                    position: 'relative',
                                    width: '100%',
                                    aspectRatio: '2 / 1',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    background: 'var(--background-static-dark-raised)',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <img
                                    src={v.pu?.still}
                                    alt=""
                                    style={{
                                      position: 'absolute',
                                      inset: '0',
                                      width: '100%',
                                      height: '100%',
                                      objectFit: 'cover',
                                    }}
                                  />
                                  {v.pu?.andAnim ? (
                                    <>
                                      <video
                                        src={v.pu?.clip}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          width: '100%',
                                          height: '100%',
                                          objectFit: 'cover',
                                          pointerEvents: 'none',
                                        }}
                                      />
                                    </>
                                  ) : null}
                                  {v.pu?.andStill ? (
                                    <>
                                      <span
                                        aria-hidden="true"
                                        style={{
                                          position: 'absolute',
                                          left: '50%',
                                          top: '50%',
                                          width: '48px',
                                          height: '48px',
                                          margin: '-24px 0 0 -24px',
                                          borderRadius: '50%',
                                          background: 'var(--background-scrim)',
                                          color: 'var(--content-static-light)',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                        }}
                                      >
                                        <DS.Glyph name="Play" size="24" />
                                      </span>
                                    </>
                                  ) : null}
                                  <span
                                    style={{
                                      position: 'absolute',
                                      left: '8px',
                                      top: '8px',
                                      height: '22px',
                                      padding: '0 8px',
                                      borderRadius: '4px',
                                      background: 'var(--background-scrim)',
                                      color: 'var(--content-static-light)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: '22px',
                                      fontWeight: '600',
                                    }}
                                  >
                                    {t(v.pu?.andBadge)}
                                  </span>
                                  <span
                                    style={{
                                      position: 'absolute',
                                      right: '8px',
                                      top: '8px',
                                      height: '22px',
                                      padding: '0 8px',
                                      borderRadius: '4px',
                                      background: 'var(--background-scrim)',
                                      color: 'var(--content-static-light)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: '22px',
                                      fontWeight: '500',
                                    }}
                                  >
                                    {t(v.pu?.andDur)}
                                  </span>
                                </div>
                                <div style={{ display: 'flex', gap: '20px', padding: '2px 4px' }}>
                                  <button
                                    onClick={v.pu?.watch}
                                    style={{
                                      border: '0',
                                      padding: '0',
                                      background: 'transparent',
                                      color: 'var(--content-primary-enable)',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-sm-font-size)',
                                      fontWeight: '600',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    Regarder
                                  </button>
                                  <button
                                    onClick={v.pu?.read}
                                    style={{
                                      border: '0',
                                      padding: '0',
                                      background: 'transparent',
                                      color: 'var(--content-primary-enable)',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-sm-font-size)',
                                      fontWeight: '600',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    Lire l’article
                                  </button>
                                  <button
                                    onClick={v.pu?.later}
                                    style={{
                                      border: '0',
                                      padding: '0',
                                      background: 'transparent',
                                      color: 'var(--content-primary-enable)',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-sm-font-size)',
                                      fontWeight: '600',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    Plus tard
                                  </button>
                                </div>
                              </>
                            ) : null}
                          </div>
                          <span
                            style={{
                              position: 'absolute',
                              left: '24px',
                              right: '24px',
                              bottom: '88px',
                              textAlign: 'center',
                              fontSize: 'var(--text-xs-font-size)',
                              lineHeight: 'var(--text-xs-line-height)',
                              fontWeight: '500',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            {t(v.pu?.andHint)}
                          </span>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
              </div>
              {v.showNav ? (
                <>
                  <div
                    data-theme={v.navTheme}
                    style={{
                      position: 'relative',
                      zIndex: '20',
                      flex: 'none',
                      background: 'var(--background-page-base)',
                      borderTop: '1px solid var(--border-secondary-enable)',
                    }}
                  >
                    <div style={{ display: 'flex', padding: '2px 0' }}>
                      {(v.tabs || []).map((t90, i90) => (
                        <Fragment key={i90}>
                          <button
                            onClick={t90?.go}
                            aria-current={t90?.current}
                            style={{
                              flex: '1',
                              border: '0',
                              background: 'transparent',
                              padding: '8px 0 6px',
                              cursor: 'pointer',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '4px',
                              color: 'var(--content-base-enable)',
                              fontFamily: 'var(--font-sans)',
                            }}
                          >
                            <span style={css(t90?.pill)}>
                              {t90?.isVideo ? (
                                <>
                                  <svg
                                    aria-hidden="true"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 21 20"
                                    fill="currentColor"
                                  >
                                    <path d="M2.25 4.9375C1.93359 4.9375 1.6875 5.21875 1.6875 5.5V14.5C1.6875 14.8164 1.93359 15.0625 2.25 15.0625H11.25C11.5312 15.0625 11.8125 14.8164 11.8125 14.5V5.5C11.8125 5.21875 11.5312 4.9375 11.25 4.9375H2.25ZM0 5.5C0 4.26953 0.984375 3.25 2.25 3.25H11.25C12.4805 3.25 13.5 4.26953 13.5 5.5V14.5C13.5 15.7656 12.4805 16.75 11.25 16.75H2.25C0.984375 16.75 0 15.7656 0 14.5V5.5ZM18.5625 13.7969V6.23828L14.625 7.99609V6.16797L18.2812 4.51562C18.457 4.44531 18.6328 4.375 18.8438 4.375C19.6172 4.375 20.25 5.00781 20.25 5.78125V14.2539C20.25 15.0273 19.6172 15.625 18.8438 15.625C18.6328 15.625 18.457 15.5898 18.2812 15.5195L14.625 13.8672V12.0039L18.5625 13.7969Z" />
                                  </svg>
                                </>
                              ) : null}
                              {t90?.isGlyph ? (
                                <>
                                  <DS.Glyph name={t90?.icon} size="24" />
                                </>
                              ) : null}
                            </span>
                            <span style={css(t90?.labelStyle)}>{t(t90?.label)}</span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span
                        style={{
                          width: '134px',
                          height: '5px',
                          borderRadius: '3px',
                          background: 'var(--content-base-enable)',
                          opacity: '.35',
                        }}
                      />
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
