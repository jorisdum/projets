// Generated from the design canvas (PlaceVideo.dc.html): markup for PlaceVideo.
// The state/behaviour lives in ./PlaceVideo.jsx; `v` is what its renderVals() returns.
import { Fragment } from 'react';
import { DS } from '../../../design-system/ds';
import { css, hostStyle, s, t } from '../../../lib/dc';

export default function PlaceVideoView(v) {
  return (
    <>
      <div
        style={{
          position: 'relative',
          width: '1180px',
          height: '960px',
          display: 'flex',
          background: 'var(--background-secondary-enable)',
          fontFamily: 'var(--font-sans)',
          color: 'var(--content-base-enable)',
        }}
      >
        <div
          role="note"
          aria-label="Work in progress : piste non confirmée"
          style={{
            position: 'absolute',
            top: '22px',
            right: '28px',
            zIndex: '50',
            transform: 'rotate(4deg)',
            padding: '10px 18px 11px',
            borderRadius: '6px',
            border: '2px dashed var(--content-invert-enable)',
            outline: '3px solid var(--background-invert-enable)',
            background: 'var(--background-invert-enable)',
            color: 'var(--content-invert-enable)',
            boxShadow: 'var(--shadow-lg)',
            fontFamily: 'var(--font-sans)',
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: '18px',
              lineHeight: '22px',
              fontWeight: '700',
              letterSpacing: '.08em',
              textTransform: 'uppercase',
            }}
          >
            Work in progress
          </div>
          <div style={{ fontSize: '12px', lineHeight: '16px', fontWeight: '500' }}>
            Piste exploratoire, non confirmée
          </div>
        </div>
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
              fontSize: '11px',
              lineHeight: '16px',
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
              <a href="Main.dc.html" onClick={pm1?.go} aria-current={pm1?.cur} style={css(pm1?.style)}>
                {t(pm1?.label)}
              </a>
            </Fragment>
          ))}
          <p
            style={{
              margin: '14px 0 6px 12px',
              fontSize: '11px',
              lineHeight: '16px',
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
              fontSize: '14px',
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
              fontSize: '14px',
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
              fontSize: '11px',
              lineHeight: '16px',
              fontWeight: '600',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: 'var(--content-secondary-enable)',
            }}
          >
            Archives
          </p>
          <a
            href="PlaceVideo.dc.html"
            aria-current="page"
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              fontSize: '14px',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              background: 'var(--background-invert-enable)',
              color: 'var(--content-invert-enable)',
              fontWeight: '600',
            }}
          >
            Place de la vidéo
          </a>
        </nav>
        <div
          style={{ position: 'relative', flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <aside
            aria-label="Réglages de la section"
            style={{
              position: 'absolute',
              zIndex: '5',
              top: '120px',
              right: '16px',
              width: '220px',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
              fontFamily: 'var(--font-sans)',
            }}
          >
            <p
              style={{
                margin: '0 0 6px 12px',
                fontSize: '11px',
                lineHeight: '16px',
                fontWeight: '600',
                letterSpacing: '.06em',
                textTransform: 'uppercase',
                color: 'var(--content-secondary-enable)',
              }}
            >
              Sur cet écran
            </p>
            <p
              style={{
                margin: '10px 0 6px 12px',
                fontSize: '12px',
                lineHeight: '16px',
                fontWeight: '600',
                letterSpacing: '.04em',
                textTransform: 'uppercase',
                color: 'var(--content-secondary-enable)',
              }}
            >
              Écrans clés
            </p>
            {(v.keys || []).map((m2, i2) => (
              <Fragment key={i2}>
                <button onClick={m2?.go} aria-pressed={m2?.on} style={css(m2?.style)}>
                  {t(m2?.label)}
                </button>
              </Fragment>
            ))}
            <p
              style={{
                margin: '10px 0 6px 12px',
                fontSize: '12px',
                lineHeight: '16px',
                fontWeight: '600',
                letterSpacing: '.04em',
                textTransform: 'uppercase',
                color: 'var(--content-secondary-enable)',
              }}
            >
              Réglage actuel
            </p>
            <span
              style={{
                padding: '8px 12px',
                borderRadius: '8px',
                background: 'var(--background-base-enable)',
                fontSize: '13px',
                lineHeight: '18px',
                fontWeight: '600',
              }}
            >
              {t(v.prefName)}
            </span>
            <button
              onClick={v.resetAll}
              style={{
                marginTop: '6px',
                height: '32px',
                padding: '0 12px',
                border: '0',
                borderRadius: '9999px',
                background: 'transparent',
                textAlign: 'left',
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: '500',
                color: 'var(--content-secondary-enable)',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              Réinitialiser la démo
            </button>
          </aside>
          <div style={{ padding: '11px', background: '#0E0E0D', borderRadius: '56px', boxShadow: 'var(--shadow-2xl)' }}>
            <div
              className="lt-phone"
              style={{
                position: 'relative',
                overflow: 'hidden',
                width: '393px',
                height: '852px',
                borderRadius: '46px',
                background: 'var(--background-page-base)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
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
                  background: '#0E0E0D',
                }}
              />
              <div
                style={{ position: 'relative', flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}
              >
                {v.isOnb ? (
                  <>
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        padding: '70px 24px 36px',
                        gap: '20px',
                        background: 'var(--background-page-base)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <img
                          src="media/daa83a36bd4b2e064404085c2a28ae9b.svg"
                          alt="Le Temps"
                          style={{ height: '18px', width: 'auto' }}
                        />
                        <span
                          style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--content-secondary-enable)' }}
                        >
                          Étape 2 sur 3
                        </span>
                      </div>
                      <div aria-hidden="true" style={{ position: 'relative', height: '300px', marginTop: '8px' }}>
                        <div
                          style={{
                            position: 'absolute',
                            left: '10px',
                            top: '30px',
                            width: '130px',
                            height: '230px',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            transform: 'rotate(-6deg)',
                            boxShadow: 'var(--shadow-lg)',
                          }}
                        >
                          <img
                            src="media/fab4ded07030c93dc6efd6ef2bfded0a.jpg"
                            alt=""
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                        <div
                          style={{
                            position: 'absolute',
                            right: '10px',
                            top: '30px',
                            width: '130px',
                            height: '230px',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            transform: 'rotate(6deg)',
                            boxShadow: 'var(--shadow-lg)',
                          }}
                        >
                          <img
                            src="media/e7280d0de0ce3292c702e98040071a69.jpg"
                            alt=""
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                        <div
                          style={{
                            position: 'absolute',
                            left: '50%',
                            top: '0',
                            marginLeft: '-80px',
                            width: '160px',
                            height: '284px',
                            borderRadius: '14px',
                            overflow: 'hidden',
                            boxShadow: 'var(--shadow-xl)',
                          }}
                        >
                          <img
                            src="media/b1e939d80df68ceb26630ec945c6888d.jpg"
                            alt=""
                            className="lt-kb"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              left: '8px',
                              right: '8px',
                              bottom: '10px',
                              padding: '3px 6px',
                              borderRadius: '4px',
                              background: 'var(--background-scrim)',
                              color: 'var(--content-static-light)',
                              fontSize: '11px',
                              lineHeight: '14px',
                              fontWeight: '500',
                              textAlign: 'center',
                            }}
                          >
                            Sous-titré, muet par défaut
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <h1
                          style={{
                            margin: '0',
                            fontFamily: 'var(--font-serif)',
                            fontWeight: '500',
                            fontSize: '28px',
                            lineHeight: '30px',
                          }}
                        >
                          Vous aimez les formats vidéo ?
                        </h1>
                        <p
                          style={{
                            margin: '0',
                            fontFamily: 'var(--font-serif)',
                            fontSize: '18px',
                            lineHeight: '23px',
                            color: 'var(--content-secondary-enable)',
                          }}
                        >
                          Voir plus de vidéos sur votre home ? La une et le haut de page restent choisis par la
                          rédaction.
                        </p>
                      </div>
                      <span style={{ flex: '1' }} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <DS.Button variant="filled" size="md" fullWidth={v.yes} onClick={v.onbYes}>
                          Oui, plus de vidéos
                        </DS.Button>
                        <DS.Button variant="plain" size="md" fullWidth={v.yes} onClick={v.onbNo}>
                          Non, garder l’équilibre actuel
                        </DS.Button>
                        <DS.Button variant="ghost" size="sm" onClick={v.onbLess}>
                          Je préfère moins de vidéos
                        </DS.Button>
                      </div>
                      <p
                        style={{
                          margin: '0',
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '16px',
                          color: 'var(--content-secondary-enable)',
                        }}
                      >
                        Modifiable à tout moment dans Paramètres › Place de la vidéo.
                      </p>
                    </div>
                  </>
                ) : null}
                {v.isHome ? (
                  <>
                    <div
                      style={{
                        flex: '1',
                        minHeight: '0',
                        overflowY: 'auto',
                        scrollbarWidth: 'none',
                        background: 'var(--background-page-base)',
                      }}
                    >
                      <div
                        style={{
                          position: 'sticky',
                          top: '0',
                          zIndex: '20',
                          background: 'var(--background-base-enable)',
                          paddingTop: '54px',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            height: '56px',
                            padding: '0 8px 0 16px',
                          }}
                        >
                          <img
                            src="media/daa83a36bd4b2e064404085c2a28ae9b.svg"
                            alt="Le Temps"
                            style={{ height: '20px', width: 'auto', display: 'block' }}
                          />
                          <span style={{ flex: '1' }} />
                          <button
                            onClick={v.goSettings}
                            aria-label="Mon compte et paramètres"
                            style={{
                              width: '44px',
                              height: '44px',
                              border: '0',
                              background: 'transparent',
                              borderRadius: '100px',
                              color: 'var(--content-base-enable)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <DS.Glyph name="User" size="20" />
                          </button>
                          <DS.Button variant="premium" size="sm">
                            S’abonner
                          </DS.Button>
                        </div>
                        <DS.Tabs />
                      </div>
                      <div
                        style={{
                          position: 'relative',
                          height: '440px',
                          overflow: 'hidden',
                          background: 'var(--background-static-dark-raised)',
                        }}
                      >
                        <img
                          src="media/b1e939d80df68ceb26630ec945c6888d.jpg"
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
                        <div
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            inset: '0',
                            background: 'linear-gradient(180deg, #17171600 35%, #171716E5 100%)',
                          }}
                        />
                        <button
                          onClick={v.openUne}
                          aria-label="Regarder la vidéo : Les glaciers suisses ont encore reculé cet été"
                          style={{
                            position: 'absolute',
                            inset: '0',
                            border: '0',
                            background: 'transparent',
                            cursor: 'pointer',
                          }}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            left: '16px',
                            top: '16px',
                            height: '24px',
                            padding: '0 10px',
                            borderRadius: '9999px',
                            background: 'var(--background-primary-enable)',
                            color: 'var(--content-static-light)',
                            fontSize: '12px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            pointerEvents: 'none',
                          }}
                        >
                          <span
                            className="lt-pulse"
                            style={{
                              width: '6px',
                              height: '6px',
                              borderRadius: '9999px',
                              background: 'var(--content-static-light)',
                            }}
                          />
                          Lecture muette
                        </span>
                        <div
                          style={{
                            position: 'absolute',
                            left: '16px',
                            right: '16px',
                            bottom: '20px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                            pointerEvents: 'none',
                          }}
                        >
                          <span
                            style={{
                              alignSelf: 'center',
                              maxWidth: '320px',
                              textAlign: 'center',
                              padding: '4px 10px',
                              borderRadius: '4px',
                              background: 'var(--background-scrim)',
                              color: 'var(--content-static-light)',
                              fontSize: '15px',
                              lineHeight: '20px',
                              fontWeight: '500',
                            }}
                          >
                            {t(v.uneSub)}
                          </span>
                          <span
                            style={{
                              fontSize: '12px',
                              lineHeight: '16px',
                              fontWeight: '600',
                              letterSpacing: '.04em',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            SUISSE · VIDÉO 0:58
                          </span>
                          <h1
                            style={{
                              margin: '0',
                              fontFamily: 'var(--font-serif)',
                              fontWeight: '500',
                              fontSize: '28px',
                              lineHeight: '30px',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            Les glaciers suisses ont encore reculé cet été
                          </h1>
                        </div>
                      </div>
                      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {(v.blocks || []).map((bk3, i3) => (
                          <Fragment key={i3}>
                            <div className={bk3?.cls}>
                              {bk3?.isVideos ? (
                                <>
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '12px',
                                      paddingTop: '8px',
                                      borderTop: '1px solid var(--border-base-enable)',
                                    }}
                                  >
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'baseline',
                                        justifyContent: 'space-between',
                                      }}
                                    >
                                      <h2
                                        style={{ margin: '0', fontSize: '20px', lineHeight: '24px', fontWeight: '500' }}
                                      >
                                        Vidéos
                                      </h2>
                                      <button
                                        onClick={v.openVideoTab}
                                        style={{
                                          height: '44px',
                                          border: '0',
                                          background: 'transparent',
                                          padding: '0',
                                          fontFamily: 'var(--font-sans)',
                                          fontSize: '14px',
                                          fontWeight: '500',
                                          color: 'var(--content-base-enable)',
                                          textDecoration: 'underline',
                                          cursor: 'pointer',
                                        }}
                                      >
                                        Tout voir
                                      </button>
                                    </div>
                                    {v.prefNoteOn ? (
                                      <>
                                        <button
                                          onClick={v.goSettings}
                                          style={{
                                            alignSelf: 'flex-start',
                                            marginTop: '-8px',
                                            padding: '0',
                                            border: '0',
                                            background: 'transparent',
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: 'var(--content-secondary-enable)',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                          }}
                                        >
                                          Selon votre réglage « {t(v.prefName)} » ·
                                          <span style={{ textDecoration: 'underline' }}>Modifier</span>
                                        </button>
                                      </>
                                    ) : null}
                                    <div
                                      style={{
                                        margin: '0 -16px',
                                        padding: '0 16px',
                                        display: 'flex',
                                        gap: '12px',
                                        overflowX: 'auto',
                                        scrollbarWidth: 'none',
                                      }}
                                    >
                                      {(v.carItems || []).map((c4, i4) => (
                                        <Fragment key={i4}>
                                          <div style={{ position: 'relative', width: `${s(v.cardW)}px`, flex: 'none' }}>
                                            <DS.VideoCard title={c4?.title} duration={c4?.dur} still={c4?.img} />
                                            <button
                                              onClick={c4?.open}
                                              aria-label={c4?.aria}
                                              style={{
                                                position: 'absolute',
                                                left: '0',
                                                right: '0',
                                                top: '0',
                                                height: '58%',
                                                border: '0',
                                                background: 'transparent',
                                                cursor: 'pointer',
                                              }}
                                            />
                                          </div>
                                        </Fragment>
                                      ))}
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              {bk3?.isArticles ? (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div
                                      style={{
                                        display: 'flex',
                                        gap: '12px',
                                        paddingBottom: '16px',
                                        borderBottom: '1px solid var(--border-secondary-enable)',
                                      }}
                                    >
                                      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            fontWeight: '600',
                                            letterSpacing: '.04em',
                                            color: 'var(--content-primary-enable)',
                                          }}
                                        >
                                          SUISSE
                                        </span>
                                        <h3
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-serif)',
                                            fontWeight: '500',
                                            fontSize: '18px',
                                            lineHeight: '23px',
                                          }}
                                        >
                                          Primes maladie : les cantons romands face à une nouvelle hausse
                                        </h3>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          4 min. de lecture
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          position: 'relative',
                                          width: '109px',
                                          height: '73px',
                                          borderRadius: '6px',
                                          overflow: 'hidden',
                                          flex: 'none',
                                        }}
                                      >
                                        <img
                                          src="media/fab4ded07030c93dc6efd6ef2bfded0a.jpg"
                                          alt=""
                                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                      </div>
                                    </div>
                                    <div
                                      style={{
                                        display: 'flex',
                                        gap: '12px',
                                        paddingBottom: '16px',
                                        borderBottom: '1px solid var(--border-secondary-enable)',
                                      }}
                                    >
                                      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            fontWeight: '600',
                                            letterSpacing: '.04em',
                                            color: 'var(--content-primary-enable)',
                                          }}
                                        >
                                          SUISSE
                                        </span>
                                        <h3
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-serif)',
                                            fontWeight: '500',
                                            fontSize: '18px',
                                            lineHeight: '23px',
                                          }}
                                        >
                                          Rail : fin du chantier de l’été sur l’axe du Simplon
                                        </h3>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          3 min. de lecture
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          position: 'relative',
                                          width: '109px',
                                          height: '73px',
                                          borderRadius: '6px',
                                          overflow: 'hidden',
                                          flex: 'none',
                                        }}
                                      >
                                        <img
                                          src="media/c0dd326f944dbbec919b180ea119066e.jpg"
                                          alt=""
                                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                        <img
                                          src="media/be162eb8fb790be0a8ab2e5748ae7c29.jpg"
                                          alt=""
                                          className="lt-gif"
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
                                </>
                              ) : null}
                              {bk3?.isChoix ? (
                                <>
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '16px',
                                      paddingTop: '8px',
                                      borderTop: '1px solid var(--border-base-enable)',
                                    }}
                                  >
                                    <h2
                                      style={{ margin: '0', fontSize: '20px', lineHeight: '24px', fontWeight: '500' }}
                                    >
                                      Le choix de la rédaction
                                    </h2>
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '8px',
                                        paddingBottom: '16px',
                                        borderBottom: '1px solid var(--border-secondary-enable)',
                                      }}
                                    >
                                      <div style={{ aspectRatio: '3 / 2', borderRadius: '6px', overflow: 'hidden' }}>
                                        <img
                                          src="media/78fea5d67f7f180712c952fd05ca9af2.jpg"
                                          alt=""
                                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                      </div>
                                      <span
                                        style={{
                                          fontSize: '12px',
                                          lineHeight: '16px',
                                          fontWeight: '600',
                                          letterSpacing: '.04em',
                                          color: 'var(--content-primary-enable)',
                                        }}
                                      >
                                        SUISSE
                                      </span>
                                      <h3
                                        style={{
                                          margin: '0',
                                          fontFamily: 'var(--font-serif)',
                                          fontWeight: '500',
                                          fontSize: '26px',
                                          lineHeight: '31px',
                                        }}
                                      >
                                        En Lavaux, des vendanges précoces et une récolte jugée prometteuse
                                      </h3>
                                      <span
                                        style={{
                                          fontSize: '12px',
                                          lineHeight: '16px',
                                          color: 'var(--content-secondary-enable)',
                                        }}
                                      >
                                        6 min. de lecture
                                      </span>
                                    </div>
                                    <div
                                      style={{
                                        display: 'flex',
                                        gap: '12px',
                                        paddingBottom: '16px',
                                        borderBottom: '1px solid var(--border-secondary-enable)',
                                      }}
                                    >
                                      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            fontWeight: '600',
                                            letterSpacing: '.04em',
                                            color: 'var(--content-primary-enable)',
                                          }}
                                        >
                                          INTERNATIONAL
                                        </span>
                                        <h3
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-serif)',
                                            fontWeight: '500',
                                            fontSize: '18px',
                                            lineHeight: '23px',
                                          }}
                                        >
                                          Commerce mondial : les exportateurs suisses cherchent de nouveaux débouchés
                                        </h3>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          7 min. de lecture
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          position: 'relative',
                                          width: '109px',
                                          height: '73px',
                                          borderRadius: '6px',
                                          overflow: 'hidden',
                                          flex: 'none',
                                        }}
                                      >
                                        <img
                                          src="media/fafd1e1e2674613510314864f4bf9f7d.jpg"
                                          alt=""
                                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              {bk3?.isMore ? (
                                <>
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '16px',
                                      paddingTop: '8px',
                                      borderTop: '1px solid var(--border-base-enable)',
                                    }}
                                  >
                                    <h2
                                      style={{ margin: '0', fontSize: '20px', lineHeight: '24px', fontWeight: '500' }}
                                    >
                                      Économie
                                    </h2>
                                    <div
                                      style={{
                                        display: 'flex',
                                        gap: '12px',
                                        paddingBottom: '16px',
                                        borderBottom: '1px solid var(--border-secondary-enable)',
                                      }}
                                    >
                                      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            fontWeight: '600',
                                            letterSpacing: '.04em',
                                            color: 'var(--content-primary-enable)',
                                          }}
                                        >
                                          ÉCONOMIE
                                        </span>
                                        <h3
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-serif)',
                                            fontWeight: '500',
                                            fontSize: '18px',
                                            lineHeight: '23px',
                                          }}
                                        >
                                          Taux directeur : la BNS garde le cap
                                        </h3>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          3 min. de lecture
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          position: 'relative',
                                          width: '109px',
                                          height: '73px',
                                          borderRadius: '6px',
                                          overflow: 'hidden',
                                          flex: 'none',
                                        }}
                                      >
                                        <img
                                          src="media/184fbb6fe272bfdf6531d8a5eb06655f.jpg"
                                          alt=""
                                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                      </div>
                                    </div>
                                    <div
                                      style={{
                                        display: 'flex',
                                        gap: '12px',
                                        paddingBottom: '16px',
                                        borderBottom: '1px solid var(--border-secondary-enable)',
                                      }}
                                    >
                                      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            fontWeight: '600',
                                            letterSpacing: '.04em',
                                            color: 'var(--content-primary-enable)',
                                          }}
                                        >
                                          ÉCONOMIE
                                        </span>
                                        <h3
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-serif)',
                                            fontWeight: '500',
                                            fontSize: '18px',
                                            lineHeight: '23px',
                                          }}
                                        >
                                          Électricité : les barrages valaisans à leur niveau maximal
                                        </h3>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          4 min. de lecture
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          position: 'relative',
                                          width: '109px',
                                          height: '73px',
                                          borderRadius: '6px',
                                          overflow: 'hidden',
                                          flex: 'none',
                                        }}
                                      >
                                        <img
                                          src="media/b395bac1bfc10e3726d8608a683e4e29.jpg"
                                          alt=""
                                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </>
                              ) : null}
                            </div>
                          </Fragment>
                        ))}
                        <div style={{ height: '8px' }} />
                      </div>
                    </div>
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
                        {(v.tabs || []).map((t5, i5) => (
                          <Fragment key={i5}>
                            <button
                              onClick={t5?.go}
                              aria-current={t5?.current}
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
                              <span style={css(t5?.pill)}>
                                {t5?.isVideo ? (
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
                                {t5?.isGlyph ? (
                                  <>
                                    <DS.Glyph name={t5?.icon} size="24" />
                                  </>
                                ) : null}
                                {t5?.dot ? (
                                  <>
                                    <span
                                      aria-label="Nouveaux contenus vidéo"
                                      style={{
                                        position: 'absolute',
                                        top: '2px',
                                        right: '12px',
                                        width: '9px',
                                        height: '9px',
                                        borderRadius: '9999px',
                                        background: 'var(--background-primary-enable)',
                                        boxShadow: '0 0 0 2px var(--background-page-base)',
                                      }}
                                    />
                                  </>
                                ) : null}
                              </span>
                              <span style={css(t5?.labelStyle)}>{t(t5?.label)}</span>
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
                {v.isReader ? (
                  <>
                    <div
                      onPointerDown={v.onDown}
                      onPointerUp={v.onUp}
                      onWheel={v.onWheel}
                      style={{
                        position: 'relative',
                        flex: '1',
                        minHeight: '0',
                        overflow: 'hidden',
                        background: 'var(--background-static-dark-raised)',
                        touchAction: 'none',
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
                        {(v.slides || []).map((v6, i6) => (
                          <Fragment key={i6}>
                            <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
                              <img
                                src={v6?.img}
                                alt=""
                                draggable="false"
                                className={v6?.kb}
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                }}
                              />
                              <div
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  background:
                                    'linear-gradient(180deg, #17171699 0%, #17171600 22%, #17171600 48%, #171716E5 100%)',
                                }}
                              />
                              {v6?.active ? (
                                <>
                                  <div
                                    aria-hidden="true"
                                    style={{
                                      position: 'absolute',
                                      zIndex: '3',
                                      left: '0',
                                      right: '0',
                                      bottom: '0',
                                      height: '3px',
                                      background: 'rgba(255,255,255,.25)',
                                    }}
                                  >
                                    <div
                                      style={{
                                        height: '3px',
                                        width: `${s(v6?.prog)}`,
                                        background: 'var(--content-static-light)',
                                        transition: 'width .25s linear',
                                      }}
                                    />
                                  </div>
                                </>
                              ) : null}
                              <div
                                style={{
                                  position: 'absolute',
                                  left: '16px',
                                  right: '72px',
                                  bottom: `${s(v.textBottom)}px`,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                }}
                              >
                                {v6?.subOn ? (
                                  <>
                                    <span
                                      style={{
                                        alignSelf: 'flex-start',
                                        padding: '4px 10px',
                                        borderRadius: '4px',
                                        background: 'var(--background-scrim)',
                                        color: 'var(--content-static-light)',
                                        fontSize: '16px',
                                        lineHeight: '22px',
                                        fontWeight: '500',
                                      }}
                                    >
                                      {t(v6?.sub)}
                                    </span>
                                  </>
                                ) : null}
                                <span
                                  style={{
                                    fontSize: '12px',
                                    lineHeight: '16px',
                                    fontWeight: '600',
                                    letterSpacing: '.04em',
                                    color: 'var(--content-static-light)',
                                  }}
                                >
                                  {t(v6?.rub)} · {t(v6?.fmt)} {t(v6?.dur)}
                                </span>
                                <h2
                                  style={{
                                    margin: '0',
                                    fontFamily: 'var(--font-serif)',
                                    fontWeight: '500',
                                    fontSize: '26px',
                                    lineHeight: '31px',
                                    color: 'var(--content-static-light)',
                                  }}
                                >
                                  {t(v6?.title)}
                                </h2>
                              </div>
                              <div
                                style={{
                                  position: 'absolute',
                                  right: '8px',
                                  bottom: `${s(v.railBottom)}px`,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '8px',
                                }}
                              >
                                <button
                                  aria-label="Partager"
                                  style={{
                                    width: '48px',
                                    height: '56px',
                                    border: '0',
                                    background: 'transparent',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '2px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '12px',
                                    fontWeight: '500',
                                  }}
                                >
                                  <DS.Glyph name="Share" size="24" />
                                  Partager
                                </button>
                                <button
                                  aria-label="Enregistrer"
                                  style={{
                                    width: '48px',
                                    height: '56px',
                                    border: '0',
                                    background: 'transparent',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '2px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '12px',
                                    fontWeight: '500',
                                  }}
                                >
                                  <DS.Glyph name="Save" size="24" />
                                  Signet
                                </button>
                              </div>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          left: '8px',
                          right: '8px',
                          top: '52px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        {v.hasChip ? (
                          <>
                            <span
                              style={{
                                height: '28px',
                                marginLeft: '6px',
                                padding: '0 12px',
                                borderRadius: '9999px',
                                background: 'var(--background-primary-enable)',
                                color: 'var(--content-static-light)',
                                fontSize: '12px',
                                fontWeight: '600',
                                display: 'flex',
                                alignItems: 'center',
                              }}
                            >
                              {t(v.readerChip)}
                            </span>
                          </>
                        ) : null}
                        {v.noChip ? (
                          <>
                            <img
                              src="media/22e42b7b5ca5601794b4bdc1ecc7909f.svg"
                              alt="Le Temps"
                              style={{ height: '16px', width: 'auto', marginLeft: '8px' }}
                            />
                          </>
                        ) : null}
                        <span style={{ flex: '1' }} />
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
                              <svg
                                aria-hidden="true"
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M4 9h3l5-4v14l-5-4H4z" />
                                <path d="M16 9l5 6M21 9l-5 6" />
                              </svg>
                            </>
                          ) : null}
                          {v.unmuted ? (
                            <>
                              <svg
                                aria-hidden="true"
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M4 9h3l5-4v14l-5-4H4z" />
                                <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
                              </svg>
                            </>
                          ) : null}
                        </button>
                        <button
                          onClick={v.closeReader}
                          aria-label="Fermer et revenir à l’accueil"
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
                      {v.ended ? (
                        <>
                          <div
                            style={{
                              position: 'absolute',
                              left: '0',
                              right: '0',
                              top: '44%',
                              display: 'flex',
                              justifyContent: 'center',
                            }}
                          >
                            <button
                              onClick={v.replay}
                              style={{
                                height: '44px',
                                padding: '0 18px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'var(--background-scrim)',
                                color: 'var(--content-static-light)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '14px',
                                fontWeight: '500',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                cursor: 'pointer',
                              }}
                            >
                              <DS.Glyph name="Play" size="20" />
                              Revoir
                            </button>
                          </div>
                        </>
                      ) : null}
                      {v.toast ? (
                        <>
                          <div
                            role="dialog"
                            aria-label="Préférence vidéo"
                            className="lt-up"
                            style={{
                              position: 'absolute',
                              zIndex: '40',
                              left: '12px',
                              right: '12px',
                              bottom: `${s(v.toastBottom)}px`,
                              padding: '14px 14px 12px',
                              borderRadius: '12px',
                              background: 'var(--background-base-enable)',
                              color: 'var(--content-base-enable)',
                              boxShadow: 'var(--shadow-xl)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '10px',
                            }}
                          >
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                <span style={{ fontSize: '16px', lineHeight: '20px', fontWeight: '600' }}>
                                  Vous aimez ces formats ?
                                </span>
                                <span
                                  style={{
                                    fontSize: '14px',
                                    lineHeight: '18px',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                >
                                  Voir plus de vidéos sur votre home ?
                                </span>
                              </div>
                              <button
                                onClick={v.toastClose}
                                aria-label="Fermer"
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  margin: '-6px -6px 0 0',
                                  border: '0',
                                  background: 'transparent',
                                  color: 'var(--content-base-enable)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <DS.Glyph name="Close" size="18" />
                              </button>
                            </div>
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                              <DS.Button variant="plain" size="sm" onClick={v.toastNo}>
                                Non
                              </DS.Button>
                              <DS.Button variant="filled" size="sm" onClick={v.toastYes}>
                                Oui
                              </DS.Button>
                            </div>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isSettings ? (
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
                      <div style={{ display: 'flex', alignItems: 'center', height: '48px', padding: '0 4px' }}>
                        <button
                          onClick={v.goHome}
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
                        <span style={{ fontSize: '16px', fontWeight: '600' }}>Paramètres</span>
                      </div>
                      <div style={{ padding: '8px 16px 0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span
                          style={{
                            fontSize: '12px',
                            lineHeight: '16px',
                            fontWeight: '600',
                            letterSpacing: '.04em',
                            color: 'var(--content-secondary-enable)',
                          }}
                        >
                          VIDÉO
                        </span>
                        <h1 style={{ margin: '4px 0 0', fontSize: '26px', lineHeight: '28px', fontWeight: '500' }}>
                          Place de la vidéo
                        </h1>
                        <p
                          style={{
                            margin: '0 0 8px',
                            fontSize: '14px',
                            lineHeight: '18px',
                            color: 'var(--content-secondary-enable)',
                          }}
                        >
                          La une et le haut de la home restent choisis par la rédaction. Ce réglage agit sur la position
                          et le nombre de blocs vidéo.
                        </p>
                      </div>
                      <div
                        style={{
                          margin: '0 16px',
                          borderRadius: '8px',
                          background: 'var(--background-base-enable)',
                          boxShadow: 'var(--shadow-base)',
                        }}
                      >
                        {(v.levels || []).map((o7, i7) => (
                          <Fragment key={i7}>
                            <div
                              style={{
                                display: 'flex',
                                gap: '12px',
                                alignItems: 'center',
                                padding: '14px 16px',
                                borderBottom: '1px solid var(--border-secondary-enable)',
                              }}
                            >
                              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <DS.Radio name="place-video" label={o7?.name} selected={o7?.on} onChange={o7?.pick} />
                                <span
                                  style={{
                                    paddingLeft: '32px',
                                    fontSize: '13px',
                                    lineHeight: '17px',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                >
                                  {t(o7?.desc)}
                                </span>
                              </div>
                              <div
                                aria-hidden="true"
                                style={{
                                  width: '40px',
                                  height: '56px',
                                  padding: '4px',
                                  borderRadius: '4px',
                                  border: '1px solid var(--border-secondary-enable)',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '3px',
                                }}
                              >
                                {(o7?.schema || []).map((sq8, i8) => (
                                  <Fragment key={i8}>
                                    <span style={{ height: '8px', borderRadius: '2px', background: `${s(sq8)}` }} />
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      <div
                        style={{
                          margin: '16px',
                          borderRadius: '8px',
                          background: 'var(--background-base-enable)',
                          boxShadow: 'var(--shadow-base)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '14px 16px',
                            borderBottom: '1px solid var(--border-secondary-enable)',
                          }}
                        >
                          <span style={{ flex: '1', fontSize: '15px', lineHeight: '20px' }}>
                            Lecture automatique (muette)
                          </span>
                          <DS.Switch isSelected={v.autoplay} onChange={v.toggleAutoplay} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px' }}>
                          <span style={{ flex: '1', fontSize: '15px', lineHeight: '20px' }}>
                            Sous-titres par défaut
                          </span>
                          <DS.Switch isSelected={v.subsOn} onChange={v.toggleSubs} />
                        </div>
                      </div>
                      <div
                        style={{
                          margin: '0 16px 16px',
                          borderRadius: '8px',
                          background: 'var(--background-base-enable)',
                          boxShadow: 'var(--shadow-base)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '14px 16px',
                            borderBottom: '1px solid var(--border-secondary-enable)',
                            fontSize: '15px',
                          }}
                        >
                          <span style={{ flex: '1' }}>Notifications</span>
                          <DS.Glyph name="ChevronRight" size="20" />
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '14px 16px',
                            borderBottom: '1px solid var(--border-secondary-enable)',
                            fontSize: '15px',
                          }}
                        >
                          <span style={{ flex: '1' }}>Newsletters</span>
                          <DS.Glyph name="ChevronRight" size="20" />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', fontSize: '15px' }}>
                          <span style={{ flex: '1' }}>Apparence</span>
                          <DS.Glyph name="ChevronRight" size="20" />
                        </div>
                      </div>
                      <div style={{ padding: '0 16px 24px' }}>
                        <DS.Button variant="filled" size="md" fullWidth={v.yes} onClick={v.goHome}>
                          Voir ma home
                        </DS.Button>
                      </div>
                    </div>
                  </>
                ) : null}
                {v.snackOn ? (
                  <>
                    <div
                      className="lt-up"
                      style={{
                        position: 'absolute',
                        zIndex: '45',
                        left: '12px',
                        right: '12px',
                        bottom: `${s(v.snackBottom)}px`,
                      }}
                    >
                      <DS.Snackbar label={v.snack} actionText="Voir ma home" onAction={v.goHome} />
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
