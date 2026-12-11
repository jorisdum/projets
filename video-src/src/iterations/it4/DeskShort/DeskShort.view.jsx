// Generated from the design canvas (DeskShort.dc.html): markup for DeskShort.
// The state/behaviour lives in ./DeskShort.jsx; `v` is what its renderVals() returns.
import { Fragment } from 'react';
import { DS } from '../../../design-system/ds';
import { css, hostStyle, s, t } from '../../../lib/dc';

export default function DeskShortView(v) {
  return (
    <>
      <div
        style={{
          width: '1680px',
          height: '900px',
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
            Place de la vidéo
          </a>
          <div
            style={{
              marginTop: '16px',
              paddingTop: '14px',
              borderTop: '1px solid var(--border-secondary-enable)',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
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
                margin: '0 12px',
                fontSize: '12px',
                lineHeight: '16px',
                color: 'var(--content-secondary-enable)',
              }}
            >
              Parcours : article → image d’appel → banque de vidéos ou création par l’IA → publication.
            </p>
          </div>
        </nav>
        <main
          style={{
            flex: '1',
            minWidth: '0',
            display: 'flex',
            flexDirection: 'column',
            padding: '24px 28px 24px 8px',
            gap: '16px',
          }}
        >
          <header style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '11px',
                  lineHeight: '16px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  textTransform: 'uppercase',
                  color: 'var(--content-secondary-enable)',
                }}
              >
                Studio du desk
              </span>
              <h1 style={{ margin: '2px 0 0', fontSize: '24px', lineHeight: '30px', fontWeight: '600' }}>
                Image d’appel de l’article
              </h1>
            </div>
            <ol
              style={{
                flex: '1',
                display: 'flex',
                gap: '8px',
                margin: '0',
                padding: '0',
                listStyle: 'none',
                justifyContent: 'flex-end',
              }}
            >
              {(v.steps || []).map((st2, i2) => (
                <Fragment key={i2}>
                  <li>
                    <button onClick={st2?.go} aria-current={st2?.cur} style={css(st2?.style)}>
                      <span style={css(st2?.badge)}>{t(st2?.n)}</span>
                      {t(st2?.label)}
                    </button>
                  </li>
                </Fragment>
              ))}
            </ol>
          </header>
          {v.isS1 ? (
            <>
              <section
                className="lt-in"
                style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <p
                  style={{
                    margin: '0',
                    fontSize: '15px',
                    lineHeight: '22px',
                    color: 'var(--content-secondary-enable)',
                  }}
                >
                  On part toujours d’un article. Choisissez celui qui a besoin d’une image d’appel.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
                  {(v.arts || []).map((ar3, i3) => (
                    <Fragment key={i3}>
                      <button
                        onClick={ar3?.pick}
                        aria-pressed={ar3?.on}
                        style={{
                          background: 'var(--background-base-enable)',
                          borderRadius: '12px',
                          boxShadow: 'var(--shadow-base)',
                          textAlign: 'left',
                          padding: '16px',
                          border: '0',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                          outline: `${s(ar3?.ring)}`,
                          outlineOffset: '-2px',
                          fontFamily: 'var(--font-sans)',
                          color: 'var(--content-base-enable)',
                        }}
                      >
                        <div
                          style={{
                            position: 'relative',
                            aspectRatio: '16 / 9',
                            borderRadius: '6px',
                            overflow: 'hidden',
                            background: '#111',
                          }}
                        >
                          <img
                            src={ar3?.img}
                            alt=""
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          />
                        </div>
                        <span
                          style={{
                            fontSize: '11px',
                            lineHeight: '16px',
                            fontWeight: '600',
                            letterSpacing: '.06em',
                            textTransform: 'uppercase',
                            color: 'var(--content-secondary-enable)',
                          }}
                        >
                          {t(ar3?.rub)} · {t(ar3?.time)}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '18px',
                            lineHeight: '23px',
                            fontWeight: '500',
                          }}
                        >
                          {t(ar3?.title)}
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--content-secondary-enable)' }}>
                          Image actuelle : {t(ar3?.cur)}
                        </span>
                      </button>
                    </Fragment>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={v.toS2}
                    style={{
                      height: '40px',
                      padding: '0 18px',
                      border: '0',
                      borderRadius: '9999px',
                      background: 'var(--background-primary-enable)',
                      color: 'var(--content-static-light)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    Choisir l’image d’appel →
                  </button>
                </div>
              </section>
            </>
          ) : null}
          {v.isS2 ? (
            <>
              <section
                className="lt-in"
                style={{ flex: '1', minHeight: '0', display: 'grid', gridTemplateColumns: '1fr 380px', gap: '18px' }}
              >
                <div
                  style={{
                    background: 'var(--background-base-enable)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-base)',
                    minHeight: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '18px',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div
                      role="radiogroup"
                      aria-label="Type d’image"
                      style={{
                        display: 'flex',
                        gap: '4px',
                        padding: '4px',
                        borderRadius: '9999px',
                        background: 'var(--background-secondary-enable)',
                      }}
                    >
                      {(v.kinds || []).map((kd4, i4) => (
                        <Fragment key={i4}>
                          <button role="radio" aria-checked={kd4?.on} onClick={kd4?.go} style={css(kd4?.style)}>
                            {t(kd4?.label)}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    {v.isGif ? (
                      <>
                        <div
                          role="tablist"
                          style={{
                            display: 'flex',
                            gap: '18px',
                            borderBottom: '1px solid var(--border-secondary-enable)',
                          }}
                        >
                          {(v.tabs || []).map((tb5, i5) => (
                            <Fragment key={i5}>
                              <button role="tab" aria-selected={tb5?.on} onClick={tb5?.go} style={css(tb5?.style)}>
                                {t(tb5?.label)}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </>
                    ) : null}
                    <span style={{ marginLeft: 'auto', fontSize: '12px', color: 'var(--content-secondary-enable)' }}>
                      Article : {t(v.artShort)}
                    </span>
                  </div>
                  {v.isStill ? (
                    <>
                      <div
                        style={{
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          display: 'grid',
                          gridTemplateColumns: 'repeat(4, 1fr)',
                          gap: '12px',
                          alignContent: 'start',
                        }}
                      >
                        {(v.photos || []).map((ph6, i6) => (
                          <Fragment key={i6}>
                            <button
                              onClick={ph6?.pick}
                              style={{
                                padding: '0',
                                border: '0',
                                background: 'transparent',
                                cursor: 'pointer',
                                textAlign: 'left',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '6px',
                                fontFamily: 'var(--font-sans)',
                                color: 'var(--content-base-enable)',
                              }}
                            >
                              <span
                                style={{
                                  position: 'relative',
                                  display: 'block',
                                  aspectRatio: '16 / 9',
                                  borderRadius: '6px',
                                  overflow: 'hidden',
                                  outline: `${s(ph6?.ring)}`,
                                  outlineOffset: '-3px',
                                }}
                              >
                                <img
                                  src={ph6?.img}
                                  alt=""
                                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                />
                              </span>
                              <span
                                style={{
                                  fontSize: '12px',
                                  lineHeight: '16px',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                {t(ph6?.cap)}
                              </span>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {v.isBank ? (
                    <>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                          <input
                            value={v.q}
                            onInput={v.onQ}
                            aria-label="Rechercher dans la banque de vidéos"
                            placeholder="Rechercher une vidéo (ex. Ukraine, pluie, élections)"
                            style={{
                              flex: '1',
                              height: '40px',
                              padding: '0 14px',
                              border: '1px solid var(--border-base-enable)',
                              borderRadius: '9999px',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '14px',
                              background: 'var(--background-base-enable)',
                              color: 'var(--content-base-enable)',
                            }}
                          />
                          <span
                            style={{ fontSize: '12px', color: 'var(--content-secondary-enable)', whiteSpace: 'nowrap' }}
                          >
                            {t(v.bankCount)}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {(v.tags || []).map((tg7, i7) => (
                            <Fragment key={i7}>
                              <button onClick={tg7?.go} aria-pressed={tg7?.on} style={css(tg7?.style)}>
                                {t(tg7?.label)}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                        <span style={{ fontSize: '12px', color: 'var(--content-secondary-enable)' }}>
                          {t(v.suggestNote)}
                        </span>
                      </div>
                      <div
                        style={{
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          display: 'grid',
                          gridTemplateColumns: 'repeat(3, 1fr)',
                          gap: '14px',
                          alignContent: 'start',
                        }}
                      >
                        {(v.bank || []).map((g8, i8) => (
                          <Fragment key={i8}>
                            <button
                              onClick={g8?.pick}
                              style={{
                                padding: '0',
                                border: '0',
                                background: 'transparent',
                                cursor: 'pointer',
                                textAlign: 'left',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '6px',
                                fontFamily: 'var(--font-sans)',
                                color: 'var(--content-base-enable)',
                              }}
                            >
                              <span
                                style={{
                                  position: 'relative',
                                  display: 'block',
                                  aspectRatio: '16 / 9',
                                  borderRadius: '6px',
                                  overflow: 'hidden',
                                  outline: `${s(g8?.ring)}`,
                                  outlineOffset: '-3px',
                                }}
                              >
                                <div className={`lt-mont ${s(g8?.fx)}`}>
                                  <img src={g8?.s1} alt="" className="lt-m1" />
                                  <img src={g8?.s2} alt="" className="lt-m2" />
                                  <img src={g8?.s3} alt="" className="lt-m3" />
                                  <span className="lt-fxl" aria-hidden="true" />
                                </div>
                                {g8?.suggest ? (
                                  <>
                                    <span
                                      style={{
                                        position: 'absolute',
                                        left: '8px',
                                        top: '8px',
                                        height: '22px',
                                        padding: '0 8px',
                                        borderRadius: '9999px',
                                        background: 'var(--background-primary-enable)',
                                        color: 'var(--content-static-light)',
                                        fontSize: '11px',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                      }}
                                    >
                                      Suggéré pour cet article
                                    </span>
                                  </>
                                ) : null}
                              </span>
                              <span style={{ fontSize: '14px', lineHeight: '18px', fontWeight: '600' }}>
                                {t(g8?.title)}
                              </span>
                              <span
                                style={{
                                  fontSize: '12px',
                                  lineHeight: '16px',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                {t(g8?.meta)}
                              </span>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {v.isCreate ? (
                    <>
                      <div
                        style={{
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '14px',
                        }}
                      >
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span
                            style={{
                              fontSize: '11px',
                              lineHeight: '16px',
                              fontWeight: '600',
                              letterSpacing: '.06em',
                              textTransform: 'uppercase',
                              color: 'var(--content-secondary-enable)',
                            }}
                          >
                            Votre demande à l’IA
                          </span>
                          <textarea
                            onInput={v.onPrompt}
                            rows="3"
                            style={{
                              padding: '12px 14px',
                              border: '1px solid var(--border-base-enable)',
                              borderRadius: '10px',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '14px',
                              lineHeight: '20px',
                              resize: 'none',
                              background: 'var(--background-base-enable)',
                              color: 'var(--content-base-enable)',
                            }}
                          >
                            {t(v.prompt)}
                          </textarea>
                        </label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span
                            style={{
                              fontSize: '11px',
                              lineHeight: '16px',
                              fontWeight: '600',
                              letterSpacing: '.06em',
                              textTransform: 'uppercase',
                              color: 'var(--content-secondary-enable)',
                            }}
                          >
                            Images sources (facultatif) · {t(v.srcCount)}
                          </span>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '8px' }}>
                            {(v.sources || []).map((sr9, i9) => (
                              <Fragment key={i9}>
                                <button
                                  onClick={sr9?.toggle}
                                  aria-pressed={sr9?.on}
                                  style={{
                                    position: 'relative',
                                    padding: '0',
                                    border: '0',
                                    borderRadius: '6px',
                                    overflow: 'hidden',
                                    aspectRatio: '16 / 9',
                                    cursor: 'pointer',
                                    outline: `${s(sr9?.ring)}`,
                                    outlineOffset: '-3px',
                                    background: '#111',
                                  }}
                                >
                                  <img
                                    src={sr9?.img}
                                    alt={sr9?.cap}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                  />
                                  {sr9?.on ? (
                                    <>
                                      <span
                                        style={{
                                          position: 'absolute',
                                          right: '6px',
                                          top: '6px',
                                          width: '22px',
                                          height: '22px',
                                          borderRadius: '9999px',
                                          background: 'var(--background-primary-enable)',
                                          color: 'var(--content-static-light)',
                                          fontSize: '12px',
                                          fontWeight: '600',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                        }}
                                      >
                                        {t(sr9?.n)}
                                      </span>
                                    </>
                                  ) : null}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{ fontSize: '13px', color: 'var(--content-secondary-enable)' }}>
                            Format 16:9 · boucle de 20 s · sans son · sans visage reconnaissable
                          </span>
                          <button
                            onClick={v.generate}
                            style={{
                              marginLeft: 'auto',
                              height: '40px',
                              padding: '0 18px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'var(--background-primary-enable)',
                              color: 'var(--content-static-light)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '14px',
                              fontWeight: '600',
                              cursor: 'pointer',
                            }}
                          >
                            {t(v.genLabel)}
                          </button>
                        </div>
                        {v.genRunning ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '14px',
                                borderRadius: '10px',
                                background: 'var(--background-secondary-enable)',
                              }}
                            >
                              <span
                                className="lt-spin"
                                style={{
                                  width: '18px',
                                  height: '18px',
                                  borderRadius: '9999px',
                                  border: '2px solid var(--border-base-enable)',
                                  borderTopColor: 'var(--background-primary-enable)',
                                }}
                              />
                              <span style={{ fontSize: '14px' }}>{t(v.genStep)}</span>
                              <span
                                style={{
                                  flex: '1',
                                  height: '4px',
                                  borderRadius: '9999px',
                                  background: 'var(--border-secondary-enable)',
                                  overflow: 'hidden',
                                }}
                              >
                                <span
                                  style={{
                                    display: 'block',
                                    height: '4px',
                                    background: 'var(--background-primary-enable)',
                                    animation: 'ltBar 2.6s linear both',
                                  }}
                                />
                              </span>
                            </div>
                          </>
                        ) : null}
                        {v.genDone ? (
                          <>
                            <div className="lt-in" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <span
                                style={{
                                  fontSize: '11px',
                                  lineHeight: '16px',
                                  fontWeight: '600',
                                  letterSpacing: '.06em',
                                  textTransform: 'uppercase',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                3 propositions générées · choisissez-en une
                              </span>
                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                                {(v.variants || []).map((vr10, i10) => (
                                  <Fragment key={i10}>
                                    <button
                                      onClick={vr10?.pick}
                                      style={{
                                        padding: '0',
                                        border: '0',
                                        background: 'transparent',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '6px',
                                        textAlign: 'left',
                                        fontFamily: 'var(--font-sans)',
                                        color: 'var(--content-base-enable)',
                                      }}
                                    >
                                      <span
                                        style={{
                                          position: 'relative',
                                          display: 'block',
                                          aspectRatio: '16 / 9',
                                          borderRadius: '6px',
                                          overflow: 'hidden',
                                          outline: `${s(vr10?.ring)}`,
                                          outlineOffset: '-3px',
                                        }}
                                      >
                                        <div className={`lt-mont ${s(vr10?.fx)}`}>
                                          <img src={vr10?.s1} alt="" className="lt-m1" />
                                          <img src={vr10?.s2} alt="" className="lt-m2" />
                                          <img src={vr10?.s3} alt="" className="lt-m3" />
                                          <span className="lt-fxl" aria-hidden="true" />
                                        </div>
                                      </span>
                                      <span style={{ fontSize: '13px', fontWeight: '600' }}>{t(vr10?.label)}</span>
                                    </button>
                                  </Fragment>
                                ))}
                              </div>
                              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                                <input type="checkbox" checked={v.saveBank} onChange={v.toggleSave} />
                                Enregistrer dans la banque de vidéos, avec les tags :<strong>{t(v.newTags)}</strong>
                              </label>
                            </div>
                          </>
                        ) : null}
                      </div>
                    </>
                  ) : null}
                </div>
                <aside
                  style={{
                    background: 'var(--background-base-enable)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-base)',
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '11px',
                      lineHeight: '16px',
                      fontWeight: '600',
                      letterSpacing: '.06em',
                      textTransform: 'uppercase',
                      color: 'var(--content-secondary-enable)',
                    }}
                  >
                    Aperçu dans l’app
                  </span>
                  <div
                    style={{
                      borderRadius: '10px',
                      background: 'var(--background-page-base)',
                      padding: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <span style={{ fontSize: '11px', color: 'var(--content-secondary-enable)' }}>
                      Teaser sur la home
                    </span>
                    <div
                      style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', background: '#111' }}
                    >
                      {v.pv?.anim ? (
                        <>
                          <div className={`lt-mont ${s(v.pv?.fx)}`}>
                            <img src={v.pv?.s1} alt="" className="lt-m1" />
                            <img src={v.pv?.s2} alt="" className="lt-m2" />
                            <img src={v.pv?.s3} alt="" className="lt-m3" />
                            <span className="lt-fxl" aria-hidden="true" />
                          </div>
                        </>
                      ) : null}
                      {v.pv?.still ? (
                        <>
                          <img
                            src={v.pv?.s1}
                            alt=""
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          />
                        </>
                      ) : null}
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '19px',
                        lineHeight: '24px',
                        fontWeight: '500',
                      }}
                    >
                      {t(v.artTitle)}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--content-tertiary-enable)' }}>
                      {t(v.artRt)} min. de lecture
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--content-secondary-enable)' }}>
                    {t(v.pvNote)}
                  </div>
                  <button
                    onClick={v.toS3}
                    disabled={v.noChoice}
                    style={{
                      marginTop: 'auto',
                      height: '40px',
                      padding: '0 18px',
                      border: '0',
                      borderRadius: '9999px',
                      background: 'var(--background-primary-enable)',
                      color: 'var(--content-static-light)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      opacity: `${s(v.s3Op)}`,
                    }}
                  >
                    Continuer vers la publication →
                  </button>
                </aside>
              </section>
            </>
          ) : null}
          {v.isS3 ? (
            <>
              <section
                className="lt-in"
                style={{ flex: '1', minHeight: '0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}
              >
                <div
                  style={{
                    background: 'var(--background-base-enable)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-base)',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '11px',
                      lineHeight: '16px',
                      fontWeight: '600',
                      letterSpacing: '.06em',
                      textTransform: 'uppercase',
                      color: 'var(--content-secondary-enable)',
                    }}
                  >
                    Récapitulatif
                  </span>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '140px 1fr',
                      rowGap: '10px',
                      fontSize: '14px',
                      lineHeight: '20px',
                    }}
                  >
                    <span style={{ color: 'var(--content-secondary-enable)' }}>Article</span>
                    <span>{t(v.artTitle)}</span>
                    <span style={{ color: 'var(--content-secondary-enable)' }}>Image d’appel</span>
                    <span>{t(v.choiceLabel)}</span>
                    <span style={{ color: 'var(--content-secondary-enable)' }}>Banque de vidéos</span>
                    <span>{t(v.bankLabel)}</span>
                    <span style={{ color: 'var(--content-secondary-enable)' }}>Apparaît</span>
                    <span>
                      Teaser sur la home et dans les rubriques · en tête de l’article · cartes « Pour vous » et « Lire
                      aussi »
                    </span>
                  </div>
                  {v.notPublished ? (
                    <>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={v.publish}
                          style={{
                            height: '40px',
                            padding: '0 18px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'var(--background-primary-enable)',
                            color: 'var(--content-static-light)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                          }}
                        >
                          Publier
                        </button>
                        <button
                          onClick={v.toS2}
                          style={{
                            height: '40px',
                            padding: '0 18px',
                            border: '1px solid var(--border-base-enable)',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                          }}
                        >
                          Modifier l’image
                        </button>
                      </div>
                    </>
                  ) : null}
                  {v.published ? (
                    <>
                      <div
                        className="lt-in"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                          padding: '14px',
                          borderRadius: '10px',
                          background: 'var(--background-secondary-enable)',
                        }}
                      >
                        <span style={{ fontSize: '15px', fontWeight: '600' }}>Publié à 16:42</span>
                        <span style={{ fontSize: '13px', color: 'var(--content-secondary-enable)' }}>
                          {t(v.pubNote)}
                        </span>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <a
                            href="Main.dc.html"
                            onClick={v.seeHome}
                            style={{
                              height: '40px',
                              padding: '0 18px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'var(--background-primary-enable)',
                              color: 'var(--content-static-light)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '14px',
                              fontWeight: '600',
                              cursor: 'pointer',
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                            }}
                          >
                            Voir sur la home (prototype)
                          </a>
                          <button
                            onClick={v.restart}
                            style={{
                              height: '40px',
                              padding: '0 18px',
                              border: '1px solid var(--border-base-enable)',
                              borderRadius: '9999px',
                              background: 'transparent',
                              color: 'var(--content-base-enable)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '14px',
                              fontWeight: '600',
                              cursor: 'pointer',
                            }}
                          >
                            Nouvel article
                          </button>
                        </div>
                      </div>
                    </>
                  ) : null}
                </div>
                <div
                  style={{
                    background: 'var(--background-base-enable)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-base)',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '11px',
                      lineHeight: '16px',
                      fontWeight: '600',
                      letterSpacing: '.06em',
                      textTransform: 'uppercase',
                      color: 'var(--content-secondary-enable)',
                    }}
                  >
                    Rendu final
                  </span>
                  <div
                    style={{
                      position: 'relative',
                      aspectRatio: '16 / 9',
                      overflow: 'hidden',
                      background: '#111',
                      borderRadius: '6px',
                    }}
                  >
                    {v.pv?.anim ? (
                      <>
                        <div className={`lt-mont ${s(v.pv?.fx)}`}>
                          <img src={v.pv?.s1} alt="" className="lt-m1" />
                          <img src={v.pv?.s2} alt="" className="lt-m2" />
                          <img src={v.pv?.s3} alt="" className="lt-m3" />
                          <span className="lt-fxl" aria-hidden="true" />
                        </div>
                        <div className="lt-subs" aria-hidden="true">
                          <span>{t(v.pvSub1)}</span>
                          <span>{t(v.pvSub2)}</span>
                          <span>{t(v.pvSub3)}</span>
                        </div>
                      </>
                    ) : null}
                    {v.pv?.still ? (
                      <>
                        <img
                          src={v.pv?.s1}
                          alt=""
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                      </>
                    ) : null}
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '22px',
                      lineHeight: '27px',
                      fontWeight: '500',
                    }}
                  >
                    {t(v.artTitle)}
                  </span>
                </div>
              </section>
            </>
          ) : null}
        </main>
      </div>
    </>
  );
}
