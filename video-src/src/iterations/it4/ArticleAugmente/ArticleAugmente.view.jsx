// Generated from the design canvas (ArticleAugmente.dc.html): markup for ArticleAugmente.
// The state/behaviour lives in ./ArticleAugmente.jsx; `v` is what its renderVals() returns.
import { Fragment } from 'react';
import { DS } from '../../../design-system/ds';
import { css, hostStyle, s, t } from '../../../lib/dc';

export default function ArticleAugmenteView(v) {
  return (
    <>
      <div
        style={{
          position: 'relative',
          width: '1680px',
          height: '960px',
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
        </nav>
        <div
          style={{
            position: 'relative',
            flex: '1',
            minWidth: '0',
            display: 'flex',
            flexDirection: 'column',
            padding: '24px 0 24px 8px',
            gap: '14px',
          }}
        >
          <header style={{ display: 'flex', alignItems: 'flex-end', gap: '24px' }}>
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span
                style={{
                  fontSize: '12px',
                  lineHeight: '16px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  textTransform: 'uppercase',
                  color: 'var(--content-primary-enable)',
                }}
              >
                Studio de publication
              </span>
              <h1
                style={{
                  margin: '0',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: '500',
                  fontSize: '26px',
                  lineHeight: '32px',
                }}
              >
                D’un article écrit à tous les formats
              </h1>
            </div>
            <ol
              aria-label="Étapes"
              style={{
                margin: '0',
                padding: '4px',
                listStyle: 'none',
                display: 'flex',
                gap: '4px',
                borderRadius: '9999px',
                background: 'var(--background-base-enable)',
                boxShadow: 'var(--shadow-base)',
              }}
            >
              {(v.steps || []).map((st2, i2) => (
                <Fragment key={i2}>
                  <li>
                    <button onClick={st2?.go} aria-current={st2?.cur} style={css(st2?.style)}>
                      <span style={css(st2?.num)}>{t(st2?.n)}</span>
                      {t(st2?.label)}
                    </button>
                  </li>
                </Fragment>
              ))}
            </ol>
          </header>
          <div style={{ flex: '1', minHeight: '0', display: 'flex', gap: '16px' }}>
            {v.showArticle ? (
              <>
                <section
                  aria-label="Article"
                  style={{
                    width: '660px',
                    flex: 'none',
                    minHeight: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'var(--background-base-enable)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-base)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      padding: '10px 16px',
                      borderBottom: '1px solid var(--border-secondary-enable)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '12px',
                      color: 'var(--content-secondary-enable)',
                    }}
                  >
                    <span
                      style={{
                        height: '22px',
                        padding: '0 8px',
                        borderRadius: '9999px',
                        background: 'var(--background-success)',
                        color: 'var(--content-success)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        fontWeight: '600',
                      }}
                    >
                      Publié
                    </span>
                    <span style={{ flex: '1' }}>CMS · Économie · série Génération Z, volet 3</span>
                    <span>{t(v.artWords)}</span>
                  </div>
                  <div
                    ref={v.artRef}
                    style={{ position: 'relative', flex: '1', minHeight: '0', overflowY: 'auto', padding: '0 0 40px' }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        aspectRatio: '21 / 9',
                        overflow: 'hidden',
                        background: 'var(--background-static-dark-raised)',
                      }}
                    >
                      <img
                        src="media/6f9237875b9b866f0c2fb275c27de6b8.jpg"
                        alt=""
                        style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ padding: '20px 40px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <h2
                        style={{
                          margin: '0',
                          fontFamily: 'var(--font-serif)',
                          fontWeight: '500',
                          fontSize: '26px',
                          lineHeight: '32px',
                        }}
                      >
                        {t(v.art?.title)}
                      </h2>
                      <p
                        style={{
                          margin: '0',
                          fontFamily: 'var(--font-serif)',
                          fontSize: '16px',
                          lineHeight: '23px',
                          color: 'var(--content-secondary-enable)',
                        }}
                      >
                        {t(v.art?.chapo)}
                      </p>
                      <span style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--content-secondary-enable)' }}>
                        {t(v.art?.byline)}
                      </span>
                      {(v.artBody || []).map((a3, i3) => (
                        <Fragment key={i3}>
                          <div data-pid={a3?.id} style={css(a3?.wrap)}>
                            {a3?.hasMark ? (
                              <>
                                <span
                                  aria-hidden="true"
                                  style={{
                                    position: 'absolute',
                                    left: '-30px',
                                    top: '4px',
                                    minWidth: '20px',
                                    height: '20px',
                                    padding: '0 5px',
                                    borderRadius: '9999px',
                                    background: `${s(a3?.markBg)}`,
                                    color: 'var(--content-static-light)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '11px',
                                    fontWeight: '700',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  {t(a3?.marks)}
                                </span>
                              </>
                            ) : null}
                            {a3?.isH ? (
                              <>
                                <h3
                                  style={{
                                    margin: '0',
                                    fontFamily: 'var(--font-sans)',
                                    fontWeight: '600',
                                    fontSize: '17px',
                                    lineHeight: '23px',
                                  }}
                                >
                                  {t(a3?.text)}
                                </h3>
                              </>
                            ) : null}
                            {a3?.isP ? (
                              <>
                                <p
                                  style={{
                                    margin: '0',
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '15px',
                                    lineHeight: '23px',
                                  }}
                                >
                                  {t(a3?.text)}
                                </p>
                              </>
                            ) : null}
                            {a3?.isI ? (
                              <>
                                <figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                  <img
                                    src={a3?.img}
                                    alt=""
                                    style={{ width: '100%', borderRadius: '2px', display: 'block' }}
                                  />
                                  <figcaption
                                    style={{
                                      fontSize: '11px',
                                      lineHeight: '15px',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    {t(a3?.text)}
                                  </figcaption>
                                </figure>
                              </>
                            ) : null}
                            {a3?.isT ? (
                              <>
                                <div
                                  style={{
                                    padding: '14px 16px',
                                    background: 'var(--background-secondary-enable)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '6px',
                                  }}
                                >
                                  <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                    {t(a3?.text)}
                                  </span>
                                  <span
                                    style={{ fontFamily: 'var(--font-serif)', fontSize: '14px', lineHeight: '21px' }}
                                  >
                                    {t(a3?.sub)}
                                  </span>
                                </div>
                              </>
                            ) : null}
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            ) : null}
            {v.isS1 ? (
              <>
                <section
                  aria-label="Assistant IA"
                  style={{
                    flex: '1',
                    minWidth: '0',
                    alignSelf: 'flex-start',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    padding: '24px',
                    background: 'var(--background-base-enable)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-base)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '9999px',
                        background: 'var(--background-invert-enable)',
                        color: 'var(--content-invert-enable)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                        fontWeight: '700',
                      }}
                    >
                      IA
                    </span>
                    <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '600' }}>
                      Assistant de déclinaison
                    </span>
                  </div>
                  <p
                    style={{
                      margin: '0',
                      fontSize: '14px',
                      lineHeight: '21px',
                      color: 'var(--content-secondary-enable)',
                    }}
                  >
                    L’article est la source. L’IA le lit et propose des éléments réutilisables: dates, chiffres,
                    citations d’archives, témoignages, photos, graphiques. Vous gardez ou écartez chaque élément, puis
                    les agents génèrent les autres formats à partir de votre sélection.
                  </p>
                  {v.scanIdle ? (
                    <>
                      <button
                        onClick={v.startScan}
                        style={{
                          alignSelf: 'flex-start',
                          height: '44px',
                          padding: '0 20px',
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
                        Analyser l’article et proposer des éléments
                      </button>
                    </>
                  ) : null}
                  {v.scanning ? (
                    <>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <span
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '14px',
                            fontWeight: '600',
                          }}
                        >
                          <span
                            className="lt-spin"
                            aria-hidden="true"
                            style={{
                              width: '14px',
                              height: '14px',
                              borderRadius: '9999px',
                              border: '2px solid var(--border-secondary-enable)',
                              borderTopColor: 'var(--background-primary-enable)',
                            }}
                          />
                          Lecture de l’article…
                        </span>
                        <span
                          aria-hidden="true"
                          style={{ height: '4px', background: 'var(--background-secondary-enable)' }}
                        >
                          <span
                            style={{
                              display: 'block',
                              height: '4px',
                              width: `${s(v.scanPct)}`,
                              background: 'var(--background-primary-enable)',
                              transition: 'width .3s',
                            }}
                          />
                        </span>
                      </div>
                    </>
                  ) : null}
                  {v.scanStarted ? (
                    <>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                        {(v.found || []).map((f4, i4) => (
                          <Fragment key={i4}>
                            <div
                              style={{
                                padding: '10px 12px',
                                borderRadius: '8px',
                                background: 'var(--background-secondary-enable)',
                                display: 'flex',
                                alignItems: 'baseline',
                                gap: '8px',
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: 'var(--font-serif)',
                                  fontSize: '22px',
                                  lineHeight: '26px',
                                  fontWeight: '500',
                                }}
                              >
                                {t(f4?.n)}
                              </span>
                              <span style={{ fontSize: '13px', color: 'var(--content-secondary-enable)' }}>
                                {t(f4?.label)}
                              </span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {v.scanDone ? (
                    <>
                      <button
                        onClick={v.toS2}
                        style={{
                          alignSelf: 'flex-start',
                          height: '44px',
                          padding: '0 20px',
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
                        Trier les {t(v.nBricks)} éléments proposés
                      </button>
                    </>
                  ) : null}
                </section>
              </>
            ) : null}
            {v.isS2 ? (
              <>
                <section
                  aria-label="Éléments proposés"
                  style={{
                    flex: '1',
                    minWidth: '0',
                    minHeight: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'var(--background-base-enable)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-base)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      padding: '16px 18px 10px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      borderBottom: '1px solid var(--border-secondary-enable)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                      <span style={{ flex: '1', fontSize: '16px', lineHeight: '22px', fontWeight: '600' }}>
                        Éléments proposés par l’IA
                      </span>
                      <button
                        onClick={v.keepAll}
                        style={{
                          height: '30px',
                          padding: '0 12px',
                          border: '1px solid var(--border-base-enable)',
                          borderRadius: '9999px',
                          background: 'transparent',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '12px',
                          fontWeight: '600',
                          color: 'var(--content-base-enable)',
                          cursor: 'pointer',
                        }}
                      >
                        Tout garder
                      </button>
                    </div>
                    <div
                      role="tablist"
                      aria-label="Types d’éléments"
                      style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}
                    >
                      {(v.typeTabs || []).map((tt5, i5) => (
                        <Fragment key={i5}>
                          <button role="tab" aria-selected={tt5?.on} onClick={tt5?.go} style={css(tt5?.style)}>
                            {t(tt5?.label)}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      minHeight: '0',
                      overflowY: 'auto',
                      padding: '10px 12px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
                    {(v.propBricks || []).map((b6, i6) => (
                      <Fragment key={i6}>
                        <div onClick={b6?.select} style={css(b6?.row)}>
                          {b6?.hasThumb ? (
                            <>
                              <img
                                src={b6?.thumb}
                                alt=""
                                style={{
                                  width: '72px',
                                  height: '48px',
                                  borderRadius: '4px',
                                  objectFit: 'cover',
                                  flex: 'none',
                                }}
                              />
                            </>
                          ) : null}
                          <div
                            style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}
                          >
                            <span
                              style={{
                                fontSize: '11px',
                                lineHeight: '14px',
                                fontWeight: '600',
                                letterSpacing: '.05em',
                                textTransform: 'uppercase',
                                color: `${s(b6?.tagColor)}`,
                              }}
                            >
                              {t(b6?.type)}
                            </span>
                            {b6?.hasValue ? (
                              <>
                                <span
                                  style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '18px',
                                    lineHeight: '22px',
                                    fontWeight: '500',
                                  }}
                                >
                                  {t(b6?.value)}
                                </span>
                              </>
                            ) : null}
                            <span style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--content-base-enable)' }}>
                              {t(b6?.text)}
                            </span>
                            {b6?.hasNote ? (
                              <>
                                <span
                                  style={{
                                    alignSelf: 'flex-start',
                                    marginTop: '2px',
                                    padding: '2px 8px',
                                    borderRadius: '4px',
                                    background: 'var(--background-warning)',
                                    color: 'var(--content-warning)',
                                    fontSize: '12px',
                                    lineHeight: '16px',
                                  }}
                                >
                                  {t(b6?.note)}
                                </span>
                              </>
                            ) : null}
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 'none' }}>
                            <button onClick={b6?.keep} aria-pressed={b6?.isOk} style={css(b6?.keepStyle)}>
                              Garder
                            </button>
                            <button onClick={b6?.drop} aria-pressed={b6?.isNo} style={css(b6?.dropStyle)}>
                              Écarter
                            </button>
                          </div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div
                    style={{
                      padding: '12px 18px',
                      borderTop: '1px solid var(--border-secondary-enable)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <span
                      style={{
                        flex: '1',
                        fontSize: '13px',
                        lineHeight: '18px',
                        color: 'var(--content-secondary-enable)',
                      }}
                    >
                      {t(v.triNote)}
                    </span>
                    <button
                      onClick={v.toS3}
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
                        opacity: `${s(v.s3Op)}`,
                      }}
                    >
                      Générer les formats
                    </button>
                  </div>
                </section>
              </>
            ) : null}
            {v.isS3 ? (
              <>
                {v.origPane ? (
                  <>
                    <section
                      aria-label="Article d’origine"
                      style={{
                        width: '440px',
                        flex: 'none',
                        minHeight: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'var(--background-base-enable)',
                        borderRadius: '12px',
                        boxShadow: 'var(--shadow-base)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          padding: '10px 14px',
                          borderBottom: '1px solid var(--border-secondary-enable)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                        }}
                      >
                        <span style={{ flex: '1', fontSize: '14px', fontWeight: '600' }}>Article d’origine</span>
                        <span style={{ fontSize: '12px', color: 'var(--content-secondary-enable)' }}>
                          tel que publié
                        </span>
                        <button
                          onClick={v.hideOrig}
                          style={{
                            height: '28px',
                            padding: '0 10px',
                            border: '1px solid var(--border-base-enable)',
                            borderRadius: '9999px',
                            background: 'transparent',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '12px',
                            fontWeight: '600',
                            color: 'var(--content-base-enable)',
                            cursor: 'pointer',
                          }}
                        >
                          Masquer
                        </button>
                      </div>
                      <div style={{ flex: '1', minHeight: '0', overflowY: 'auto', padding: '0 0 32px' }}>
                        <img
                          src="media/6f9237875b9b866f0c2fb275c27de6b8.jpg"
                          alt=""
                          style={{ width: '100%', aspectRatio: '21 / 9', objectFit: 'cover', display: 'block' }}
                        />
                        <div style={{ padding: '16px 22px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          <h2
                            style={{
                              margin: '0',
                              fontFamily: 'var(--font-serif)',
                              fontWeight: '500',
                              fontSize: '20px',
                              lineHeight: '25px',
                            }}
                          >
                            {t(v.art?.title)}
                          </h2>
                          <p
                            style={{
                              margin: '0',
                              fontFamily: 'var(--font-serif)',
                              fontSize: '14px',
                              lineHeight: '20px',
                              color: 'var(--content-secondary-enable)',
                            }}
                          >
                            {t(v.art?.chapo)}
                          </p>
                          {(v.origBody || []).map((a7, i7) => (
                            <Fragment key={i7}>
                              {a7?.isH ? (
                                <>
                                  <h3
                                    style={{
                                      margin: '4px 0 0',
                                      fontFamily: 'var(--font-sans)',
                                      fontWeight: '600',
                                      fontSize: '15px',
                                      lineHeight: '20px',
                                    }}
                                  >
                                    {t(a7?.text)}
                                  </h3>
                                </>
                              ) : null}
                              {a7?.isP ? (
                                <>
                                  <p
                                    style={{
                                      margin: '0',
                                      fontFamily: 'var(--font-serif)',
                                      fontSize: '14px',
                                      lineHeight: '21px',
                                    }}
                                  >
                                    {t(a7?.text)}
                                  </p>
                                </>
                              ) : null}
                              {a7?.isI ? (
                                <>
                                  <figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    <img src={a7?.img} alt="" style={{ width: '100%', display: 'block' }} />
                                    <figcaption
                                      style={{
                                        fontSize: '11px',
                                        lineHeight: '15px',
                                        color: 'var(--content-secondary-enable)',
                                      }}
                                    >
                                      {t(a7?.text)}
                                    </figcaption>
                                  </figure>
                                </>
                              ) : null}
                              {a7?.isT ? (
                                <>
                                  <div
                                    style={{
                                      padding: '12px 14px',
                                      background: 'var(--background-secondary-enable)',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '4px',
                                    }}
                                  >
                                    <span style={{ fontSize: '12px', lineHeight: '17px', fontWeight: '600' }}>
                                      {t(a7?.text)}
                                    </span>
                                    <span
                                      style={{ fontFamily: 'var(--font-serif)', fontSize: '13px', lineHeight: '19px' }}
                                    >
                                      {t(a7?.sub)}
                                    </span>
                                  </div>
                                </>
                              ) : null}
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </section>
                  </>
                ) : null}
                {v.apPane ? (
                  <>
                    <section
                      aria-label={v.apName}
                      style={{
                        width: '440px',
                        flex: 'none',
                        minHeight: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'var(--background-base-enable)',
                        borderRadius: '12px',
                        boxShadow: 'var(--shadow-base)',
                        overflow: 'hidden',
                      }}
                    >
                      {v.isHub ? (
                        <>
                          <div
                            style={{
                              padding: '16px 18px 10px',
                              borderBottom: '1px solid var(--border-secondary-enable)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '2px',
                            }}
                          >
                            <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '600' }}>
                              Éléments retenus
                            </span>
                            <span
                              style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--content-secondary-enable)' }}
                            >
                              {t(v.hubMeta)}
                            </span>
                          </div>
                          <div
                            style={{
                              flex: '1',
                              minHeight: '0',
                              overflowY: 'auto',
                              padding: '8px 12px 16px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                            }}
                          >
                            {(v.keptBricks || []).map((b8, i8) => (
                              <Fragment key={i8}>
                                <div style={css(b8?.row)}>
                                  {b8?.hasThumb ? (
                                    <>
                                      <img
                                        src={b8?.thumb}
                                        alt=""
                                        style={{
                                          width: '56px',
                                          height: '38px',
                                          borderRadius: '4px',
                                          objectFit: 'cover',
                                          flex: 'none',
                                        }}
                                      />
                                    </>
                                  ) : null}
                                  <div
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '1px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: '11px',
                                        lineHeight: '14px',
                                        fontWeight: '600',
                                        letterSpacing: '.05em',
                                        textTransform: 'uppercase',
                                        color: `${s(b8?.tagColor)}`,
                                      }}
                                    >
                                      {t(b8?.type)}
                                      <span
                                        style={{
                                          fontWeight: '500',
                                          textTransform: 'none',
                                          letterSpacing: '0',
                                          color: 'var(--content-tertiary-enable)',
                                        }}
                                      >
                                        {' '}
                                        · {t(b8?.usedIn)}
                                      </span>
                                    </span>
                                    <span style={{ fontSize: '13px', lineHeight: '18px' }}>
                                      {b8?.hasValue ? (
                                        <>
                                          <strong>{t(b8?.value)} </strong>
                                        </>
                                      ) : null}
                                      {t(b8?.text)}
                                    </span>
                                  </div>
                                  <button onClick={b8?.toggle} aria-pressed={b8?.onStr} style={css(b8?.btn)}>
                                    {t(b8?.btnLabel)}
                                  </button>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </>
                      ) : null}
                      {v.isChat ? (
                        <>
                          <div
                            style={{
                              padding: '16px 18px 12px',
                              borderBottom: '1px solid var(--border-secondary-enable)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '12px',
                            }}
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '9999px',
                                background: 'var(--background-invert-enable)',
                                color: 'var(--content-invert-enable)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '13px',
                                fontWeight: '700',
                              }}
                            >
                              IA
                            </span>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <span style={{ fontSize: '15px', lineHeight: '20px', fontWeight: '600' }}>
                                Agent rédacteur en chef
                              </span>
                              <span
                                style={{
                                  fontSize: '12px',
                                  lineHeight: '16px',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                Orchestre les agents Rédaction, Social, Motion, Voix et Podcast
                              </span>
                            </div>
                          </div>
                          <div
                            ref={v.chatRef}
                            style={{
                              flex: '1',
                              minHeight: '0',
                              overflowY: 'auto',
                              padding: '16px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '12px',
                            }}
                          >
                            {(v.chat || []).map((m9, i9) => (
                              <Fragment key={i9}>
                                <div className="lt-up" style={css(m9?.wrap)}>
                                  <div style={css(m9?.bubble)}>{t(m9?.text)}</div>
                                  {m9?.hasCard ? (
                                    <>
                                      <button
                                        onClick={m9?.open}
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '10px',
                                          padding: '10px 12px',
                                          border: '1px solid var(--border-secondary-enable)',
                                          borderRadius: '10px',
                                          background: 'var(--background-page-base)',
                                          textAlign: 'left',
                                          fontFamily: 'var(--font-sans)',
                                          cursor: 'pointer',
                                          color: 'var(--content-base-enable)',
                                          maxWidth: '340px',
                                        }}
                                      >
                                        <img
                                          src={m9?.thumb}
                                          alt=""
                                          style={{
                                            width: '56px',
                                            height: '40px',
                                            borderRadius: '4px',
                                            objectFit: 'cover',
                                          }}
                                        />
                                        <span style={{ display: 'flex', flexDirection: 'column' }}>
                                          <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                            {t(m9?.cardTitle)}
                                          </span>
                                          <span
                                            style={{
                                              fontSize: '12px',
                                              lineHeight: '16px',
                                              color: 'var(--content-secondary-enable)',
                                            }}
                                          >
                                            {t(m9?.cardMeta)}
                                          </span>
                                        </span>
                                      </button>
                                    </>
                                  ) : null}
                                </div>
                              </Fragment>
                            ))}
                            {v.typing ? (
                              <>
                                <div
                                  style={{
                                    alignSelf: 'flex-start',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '10px 14px',
                                    borderRadius: '14px',
                                    background: 'var(--background-secondary-enable)',
                                    fontSize: '13px',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                >
                                  <span
                                    className="lt-spin"
                                    aria-hidden="true"
                                    style={{
                                      width: '14px',
                                      height: '14px',
                                      borderRadius: '9999px',
                                      border: '2px solid var(--border-secondary-enable)',
                                      borderTopColor: 'var(--content-base-enable)',
                                    }}
                                  />
                                  {t(v.typingText)}
                                </div>
                              </>
                            ) : null}
                          </div>
                          <div
                            style={{
                              padding: '12px 16px 16px',
                              borderTop: '1px solid var(--border-secondary-enable)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '10px',
                            }}
                          >
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                              {(v.prompts || []).map((p10, i10) => (
                                <Fragment key={i10}>
                                  <button
                                    onClick={p10?.go}
                                    style={{
                                      height: '32px',
                                      padding: '0 12px',
                                      border: '1px solid var(--border-base-enable)',
                                      borderRadius: '9999px',
                                      background: 'transparent',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: '13px',
                                      color: 'var(--content-base-enable)',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    {t(p10?.label)}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                            <div
                              style={{
                                height: '44px',
                                padding: '0 6px 0 14px',
                                border: '1px solid var(--border-base-enable)',
                                borderRadius: '9999px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontSize: '14px',
                                color: 'var(--content-tertiary-enable)',
                              }}
                            >
                              <span style={{ flex: '1' }}>Demandez un format ou une modification…</span>
                              <span
                                aria-hidden="true"
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  borderRadius: '9999px',
                                  background: 'var(--background-secondary-enable)',
                                }}
                              />
                            </div>
                          </div>
                        </>
                      ) : null}
                      {v.isPlan ? (
                        <>
                          <div
                            style={{
                              padding: '16px 18px 12px',
                              borderBottom: '1px solid var(--border-secondary-enable)',
                              display: 'flex',
                              alignItems: 'flex-end',
                              gap: '12px',
                            }}
                          >
                            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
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
                                Plan de diffusion
                              </span>
                              <span
                                style={{
                                  fontFamily: 'var(--font-serif)',
                                  fontSize: '20px',
                                  lineHeight: '25px',
                                  fontWeight: '500',
                                }}
                              >
                                Mardi 24 novembre
                              </span>
                            </div>
                            <button
                              onClick={v.genAll}
                              style={{
                                height: '36px',
                                padding: '0 14px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'var(--background-primary-enable)',
                                color: 'var(--content-static-light)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '13px',
                                fontWeight: '600',
                                cursor: 'pointer',
                              }}
                            >
                              Tout générer
                            </button>
                          </div>
                          <div
                            style={{
                              flex: '1',
                              minHeight: '0',
                              overflowY: 'auto',
                              padding: '8px 12px 16px',
                              display: 'flex',
                              flexDirection: 'column',
                            }}
                          >
                            {(v.plan || []).map((r11, i11) => (
                              <Fragment key={i11}>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                  <div
                                    style={{
                                      width: '48px',
                                      flex: 'none',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      alignItems: 'flex-end',
                                      paddingTop: '14px',
                                    }}
                                  >
                                    <span style={{ fontSize: '15px', lineHeight: '20px', fontWeight: '600' }}>
                                      {t(r11?.time)}
                                    </span>
                                  </div>
                                  <div
                                    aria-hidden="true"
                                    style={{
                                      width: '12px',
                                      flex: 'none',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      alignItems: 'center',
                                    }}
                                  >
                                    <span
                                      style={{
                                        marginTop: '18px',
                                        width: '10px',
                                        height: '10px',
                                        borderRadius: '9999px',
                                        background: `${s(r11?.dot)}`,
                                      }}
                                    />
                                    <span
                                      style={{ flex: '1', width: '2px', background: 'var(--border-secondary-enable)' }}
                                    />
                                  </div>
                                  <button onClick={r11?.open} style={css(r11?.card)}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                      <span
                                        style={{ flex: '1', fontSize: '15px', lineHeight: '20px', fontWeight: '600' }}
                                      >
                                        {t(r11?.label)}
                                      </span>
                                      <span style={css(r11?.pill)}>{t(r11?.status)}</span>
                                    </span>
                                    <span
                                      style={{
                                        fontSize: '12px',
                                        lineHeight: '16px',
                                        color: 'var(--content-secondary-enable)',
                                      }}
                                    >
                                      {t(r11?.channels)}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: '12px',
                                        lineHeight: '16px',
                                        color: 'var(--content-tertiary-enable)',
                                      }}
                                    >
                                      Agent {t(r11?.agent)} · {t(r11?.uses)}
                                    </span>
                                  </button>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                          <div
                            style={{
                              padding: '12px 18px',
                              borderTop: '1px solid var(--border-secondary-enable)',
                              fontSize: '12px',
                              lineHeight: '16px',
                              color: 'var(--content-secondary-enable)',
                            }}
                          >
                            {t(v.planNote)}
                          </div>
                        </>
                      ) : null}
                    </section>
                  </>
                ) : null}
                <section
                  aria-label="Aperçu du format"
                  style={{
                    flex: '1',
                    minWidth: '0',
                    minHeight: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'var(--background-base-enable)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-base)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    role="tablist"
                    aria-label="Formats"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0',
                      padding: '10px 10px',
                      borderBottom: '1px solid var(--border-secondary-enable)',
                    }}
                  >
                    {(v.fmtTabs || []).map((t12, i12) => (
                      <Fragment key={i12}>
                        <button role="tab" aria-selected={t12?.on} onClick={t12?.go} style={css(t12?.style)}>
                          <span
                            aria-hidden="true"
                            style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '9999px',
                              background: `${s(t12?.dot)}`,
                            }}
                          />
                          {t(t12?.label)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <div
                    style={{
                      padding: '12px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      borderBottom: '1px solid var(--border-secondary-enable)',
                    }}
                  >
                    <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '15px', lineHeight: '20px', fontWeight: '600' }}>
                        {t(v.cur?.label)}
                        <span style={{ fontWeight: '500', color: 'var(--content-secondary-enable)' }}>
                          · {t(v.cur?.agentLabel)}
                        </span>
                      </span>
                      <span style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--content-secondary-enable)' }}>
                        {t(v.cur?.channels)} · utilise {t(v.cur?.usesTxt)}
                      </span>
                    </div>
                    <span style={css(v.cur?.pill)}>{t(v.cur?.status)}</span>
                    {v.cur?.canGen ? (
                      <>
                        <button
                          onClick={v.cur?.gen}
                          style={{
                            height: '36px',
                            padding: '0 14px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'var(--background-primary-enable)',
                            color: 'var(--content-static-light)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '13px',
                            fontWeight: '600',
                            cursor: 'pointer',
                          }}
                        >
                          {t(v.cur?.genLabel)}
                        </button>
                      </>
                    ) : null}
                  </div>
                  <div
                    style={{
                      position: 'relative',
                      flex: '1',
                      minHeight: '0',
                      overflowY: 'auto',
                      background: 'var(--background-secondary-enable)',
                    }}
                  >
                    {v.cur?.isIdle ? (
                      <>
                        <div
                          style={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            padding: '40px',
                            textAlign: 'center',
                          }}
                        >
                          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', lineHeight: '28px' }}>
                            Ce format n’existe pas encore
                          </span>
                          <span
                            style={{
                              maxWidth: '380px',
                              fontSize: '14px',
                              lineHeight: '20px',
                              color: 'var(--content-secondary-enable)',
                            }}
                          >
                            L’agent {t(v.cur?.agent)} va le composer à partir de {t(v.cur?.usesTxt)}. Vous relisez avant
                            publication.
                          </span>
                          <button
                            onClick={v.cur?.gen}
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
                            Générer avec l’agent {t(v.cur?.agent)}
                          </button>
                        </div>
                      </>
                    ) : null}
                    {v.cur?.isRun ? (
                      <>
                        <div
                          style={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '14px',
                            padding: '40px',
                          }}
                        >
                          <span
                            className="lt-spin"
                            aria-hidden="true"
                            style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '9999px',
                              border: '3px solid var(--border-secondary-enable)',
                              borderTopColor: 'var(--background-primary-enable)',
                            }}
                          />
                          <span style={{ fontSize: '15px', fontWeight: '600' }}>
                            Agent {t(v.cur?.agent)} au travail
                          </span>
                          <span style={{ fontSize: '13px', color: 'var(--content-secondary-enable)' }}>
                            {t(v.cur?.step)}
                          </span>
                        </div>
                      </>
                    ) : null}
                    {v.cur?.show ? (
                      <>
                        {v.cur?.isStale ? (
                          <>
                            <div
                              style={{
                                margin: '16px 20px 0',
                                padding: '10px 14px',
                                borderRadius: '8px',
                                background: 'var(--background-warning)',
                                color: 'var(--content-warning)',
                                fontSize: '13px',
                                lineHeight: '18px',
                              }}
                            >
                              La sélection d’éléments a changé depuis cette version. Régénérez pour l’appliquer.
                            </div>
                          </>
                        ) : null}
                        {v.isWeb ? (
                          <>
                            <div
                              style={{
                                padding: '14px 20px 32px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '12px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span
                                  style={{
                                    flex: '1',
                                    fontSize: '12px',
                                    lineHeight: '16px',
                                    fontWeight: '600',
                                    letterSpacing: '.04em',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                >
                                  MODULES PROPOSÉS PAR L’AGENT · {t(v.modCount)}
                                </span>
                                {v.canShowOrig ? (
                                  <>
                                    <button
                                      onClick={v.showOrig}
                                      style={{
                                        height: '28px',
                                        padding: '0 10px',
                                        border: '1px solid var(--border-base-enable)',
                                        borderRadius: '9999px',
                                        background: 'transparent',
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '12px',
                                        fontWeight: '600',
                                        color: 'var(--content-base-enable)',
                                        cursor: 'pointer',
                                      }}
                                    >
                                      Afficher l’article d’origine
                                    </button>
                                  </>
                                ) : null}
                              </div>
                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
                                {(v.mods || []).map((md13, i13) => (
                                  <Fragment key={i13}>
                                    <div onClick={md13?.select} style={css(md13?.card)}>
                                      <span style={{ fontSize: '12px', lineHeight: '16px', fontWeight: '600' }}>
                                        {t(md13?.label)}
                                      </span>
                                      <span
                                        style={{
                                          fontSize: '11px',
                                          lineHeight: '14px',
                                          color: 'var(--content-secondary-enable)',
                                        }}
                                      >
                                        {t(md13?.where)}
                                      </span>
                                      {md13?.ok ? (
                                        <>
                                          <button
                                            onClick={md13?.toggle}
                                            aria-pressed={md13?.onStr}
                                            style={css(md13?.btn)}
                                          >
                                            {t(md13?.btnLabel)}
                                          </button>
                                        </>
                                      ) : null}
                                      {md13?.ko ? (
                                        <>
                                          <span
                                            style={{
                                              fontSize: '11px',
                                              lineHeight: '14px',
                                              color: 'var(--content-warning)',
                                            }}
                                          >
                                            {t(md13?.why)}
                                          </span>
                                        </>
                                      ) : null}
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                              <div
                                ref={v.enrRef}
                                style={{
                                  position: 'relative',
                                  margin: '4px auto 0',
                                  width: '100%',
                                  maxWidth: '640px',
                                  padding: '0 0 28px',
                                  background: 'var(--background-page-base)',
                                  borderRadius: '4px',
                                  boxShadow: 'var(--shadow-base)',
                                }}
                              >
                                <img
                                  src="media/6f9237875b9b866f0c2fb275c27de6b8.jpg"
                                  alt=""
                                  style={{
                                    width: '100%',
                                    aspectRatio: '21 / 9',
                                    objectFit: 'cover',
                                    display: 'block',
                                    borderRadius: '4px 4px 0 0',
                                  }}
                                />
                                <div
                                  style={{
                                    padding: '18px 28px 0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '12px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: '12px',
                                      lineHeight: '16px',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                      color: 'var(--content-primary-enable)',
                                    }}
                                  >
                                    ÉCONOMIE · ARTICLE ENRICHI
                                  </span>
                                  <h2
                                    style={{
                                      margin: '0',
                                      fontFamily: 'var(--font-serif)',
                                      fontWeight: '500',
                                      fontSize: '26px',
                                      lineHeight: '32px',
                                    }}
                                  >
                                    {t(v.art?.title)}
                                  </h2>
                                  <p
                                    style={{
                                      margin: '0',
                                      fontFamily: 'var(--font-serif)',
                                      fontSize: '16px',
                                      lineHeight: '23px',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    {t(v.art?.chapo)}
                                  </p>
                                  {(v.seg0 || []).map((a14, i14) => (
                                    <Fragment key={i14}>
                                      {a14?.isH ? (
                                        <>
                                          <h3
                                            style={{
                                              margin: '6px 0 0',
                                              fontFamily: 'var(--font-sans)',
                                              fontWeight: '600',
                                              fontSize: '17px',
                                              lineHeight: '23px',
                                            }}
                                          >
                                            {t(a14?.text)}
                                          </h3>
                                        </>
                                      ) : null}
                                      {a14?.isP ? (
                                        <>
                                          <p
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-serif)',
                                              fontSize: '16px',
                                              lineHeight: '24px',
                                            }}
                                          >
                                            {t(a14?.text)}
                                          </p>
                                        </>
                                      ) : null}
                                      {a14?.isI ? (
                                        <>
                                          <figure
                                            style={{
                                              margin: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <img src={a14?.img} alt="" style={{ width: '100%', display: 'block' }} />
                                            <figcaption
                                              style={{
                                                fontSize: '11px',
                                                lineHeight: '15px',
                                                color: 'var(--content-secondary-enable)',
                                              }}
                                            >
                                              {t(a14?.text)}
                                            </figcaption>
                                          </figure>
                                        </>
                                      ) : null}
                                      {a14?.isT ? (
                                        <>
                                          <div
                                            style={{
                                              padding: '14px 16px',
                                              background: 'var(--background-secondary-enable)',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '6px',
                                            }}
                                          >
                                            <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                              {t(a14?.text)}
                                            </span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-serif)',
                                                fontSize: '14px',
                                                lineHeight: '21px',
                                              }}
                                            >
                                              {t(a14?.sub)}
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                    </Fragment>
                                  ))}
                                  {v.slot_frise?.on ? (
                                    <>
                                      <div
                                        data-mod="frise"
                                        className="lt-up"
                                        style={{
                                          margin: '8px -14px',
                                          padding: '14px',
                                          border: '2px dashed var(--background-primary-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '12px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <span
                                            style={{
                                              height: '22px',
                                              padding: '0 8px',
                                              borderRadius: '9999px',
                                              background: 'var(--background-primary-enable)',
                                              color: 'var(--content-static-light)',
                                              fontSize: '11px',
                                              fontWeight: '700',
                                              letterSpacing: '.04em',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                            }}
                                          >
                                            MODULE IA · FRISE CHRONOLOGIQUE
                                          </span>
                                          <span
                                            style={{
                                              flex: '1',
                                              fontSize: '12px',
                                              color: 'var(--content-secondary-enable)',
                                            }}
                                          >
                                            {t(v.slot_frise?.uses)}
                                          </span>
                                          <button
                                            onClick={v.slot_frise?.toggle}
                                            style={{
                                              height: '26px',
                                              padding: '0 10px',
                                              border: '1px solid var(--border-base-enable)',
                                              borderRadius: '9999px',
                                              background: 'var(--background-page-base)',
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: '12px',
                                              fontWeight: '600',
                                              color: 'var(--content-base-enable)',
                                              cursor: 'pointer',
                                            }}
                                          >
                                            Retirer
                                          </button>
                                        </div>
                                        <h2
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-serif)',
                                            fontWeight: '500',
                                            fontSize: '20px',
                                            lineHeight: '26px',
                                          }}
                                        >
                                          Cinquante ans de crises, en un coup d’œil
                                        </h2>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                          {(v.frise || []).map((fr15, i15) => (
                                            <Fragment key={i15}>
                                              <div style={{ display: 'flex', gap: '14px' }}>
                                                <div
                                                  aria-hidden="true"
                                                  style={{
                                                    width: '14px',
                                                    flex: 'none',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: 'center',
                                                  }}
                                                >
                                                  <span
                                                    style={{
                                                      marginTop: '6px',
                                                      width: '12px',
                                                      height: '12px',
                                                      borderRadius: '9999px',
                                                      background: 'var(--background-primary-enable)',
                                                    }}
                                                  />
                                                  <span
                                                    style={{
                                                      flex: '1',
                                                      width: '2px',
                                                      background: 'var(--border-secondary-enable)',
                                                    }}
                                                  />
                                                </div>
                                                <div
                                                  style={{
                                                    flex: '1',
                                                    display: 'flex',
                                                    gap: '12px',
                                                    paddingBottom: '18px',
                                                  }}
                                                >
                                                  <div
                                                    style={{
                                                      flex: '1',
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '2px',
                                                    }}
                                                  >
                                                    <span
                                                      style={{
                                                        fontSize: '13px',
                                                        lineHeight: '18px',
                                                        fontWeight: '700',
                                                        color: 'var(--content-primary-enable)',
                                                      }}
                                                    >
                                                      {t(fr15?.date)}
                                                    </span>
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-serif)',
                                                        fontSize: '16px',
                                                        lineHeight: '22px',
                                                      }}
                                                    >
                                                      {t(fr15?.text)}
                                                    </span>
                                                    {fr15?.hasQuote ? (
                                                      <>
                                                        <span
                                                          style={{
                                                            fontFamily: 'var(--font-serif)',
                                                            fontSize: '14px',
                                                            lineHeight: '20px',
                                                            fontStyle: 'italic',
                                                            color: 'var(--content-secondary-enable)',
                                                          }}
                                                        >
                                                          {t(fr15?.quote)}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                  </div>
                                                  {fr15?.hasImg ? (
                                                    <>
                                                      <img
                                                        src={fr15?.img}
                                                        alt=""
                                                        style={{
                                                          width: '120px',
                                                          height: '80px',
                                                          objectFit: 'cover',
                                                          borderRadius: '2px',
                                                          flex: 'none',
                                                        }}
                                                      />
                                                    </>
                                                  ) : null}
                                                </div>
                                              </div>
                                            </Fragment>
                                          ))}
                                        </div>
                                      </div>
                                    </>
                                  ) : null}
                                  {v.slot_frise?.sugg ? (
                                    <>
                                      <div
                                        data-mod="frise"
                                        style={{
                                          margin: '4px 0',
                                          padding: '8px 12px',
                                          border: '1px dashed var(--border-base-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '10px',
                                          fontSize: '13px',
                                          color: 'var(--content-secondary-enable)',
                                        }}
                                      >
                                        <span style={{ flex: '1' }}>
                                          Suggestion de l’agent ici:
                                          <strong style={{ color: 'var(--content-base-enable)' }}>
                                            Frise chronologique
                                          </strong>
                                        </span>
                                        <button
                                          onClick={v.slot_frise?.toggle}
                                          style={{
                                            height: '26px',
                                            padding: '0 10px',
                                            border: '0',
                                            borderRadius: '9999px',
                                            background: 'var(--background-invert-enable)',
                                            color: 'var(--content-invert-enable)',
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          Ajouter
                                        </button>
                                      </div>
                                    </>
                                  ) : null}
                                  {(v.seg1 || []).map((a16, i16) => (
                                    <Fragment key={i16}>
                                      {a16?.isH ? (
                                        <>
                                          <h3
                                            style={{
                                              margin: '6px 0 0',
                                              fontFamily: 'var(--font-sans)',
                                              fontWeight: '600',
                                              fontSize: '17px',
                                              lineHeight: '23px',
                                            }}
                                          >
                                            {t(a16?.text)}
                                          </h3>
                                        </>
                                      ) : null}
                                      {a16?.isP ? (
                                        <>
                                          <p
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-serif)',
                                              fontSize: '16px',
                                              lineHeight: '24px',
                                            }}
                                          >
                                            {t(a16?.text)}
                                          </p>
                                        </>
                                      ) : null}
                                      {a16?.isI ? (
                                        <>
                                          <figure
                                            style={{
                                              margin: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <img src={a16?.img} alt="" style={{ width: '100%', display: 'block' }} />
                                            <figcaption
                                              style={{
                                                fontSize: '11px',
                                                lineHeight: '15px',
                                                color: 'var(--content-secondary-enable)',
                                              }}
                                            >
                                              {t(a16?.text)}
                                            </figcaption>
                                          </figure>
                                        </>
                                      ) : null}
                                      {a16?.isT ? (
                                        <>
                                          <div
                                            style={{
                                              padding: '14px 16px',
                                              background: 'var(--background-secondary-enable)',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '6px',
                                            }}
                                          >
                                            <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                              {t(a16?.text)}
                                            </span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-serif)',
                                                fontSize: '14px',
                                                lineHeight: '21px',
                                              }}
                                            >
                                              {t(a16?.sub)}
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                    </Fragment>
                                  ))}
                                  {v.slot_scrolly?.on ? (
                                    <>
                                      <div
                                        data-mod="scrolly"
                                        className="lt-up"
                                        style={{
                                          margin: '8px -14px',
                                          padding: '14px',
                                          border: '2px dashed var(--background-primary-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '12px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <span
                                            style={{
                                              height: '22px',
                                              padding: '0 8px',
                                              borderRadius: '9999px',
                                              background: 'var(--background-primary-enable)',
                                              color: 'var(--content-static-light)',
                                              fontSize: '11px',
                                              fontWeight: '700',
                                              letterSpacing: '.04em',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                            }}
                                          >
                                            MODULE IA · SCROLLYTELLING
                                          </span>
                                          <span
                                            style={{
                                              flex: '1',
                                              fontSize: '12px',
                                              color: 'var(--content-secondary-enable)',
                                            }}
                                          >
                                            {t(v.slot_scrolly?.uses)}
                                          </span>
                                          <button
                                            onClick={v.slot_scrolly?.toggle}
                                            style={{
                                              height: '26px',
                                              padding: '0 10px',
                                              border: '1px solid var(--border-base-enable)',
                                              borderRadius: '9999px',
                                              background: 'var(--background-page-base)',
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: '12px',
                                              fontWeight: '600',
                                              color: 'var(--content-base-enable)',
                                              cursor: 'pointer',
                                            }}
                                          >
                                            Retirer
                                          </button>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                                          <h2
                                            style={{
                                              flex: '1',
                                              margin: '0',
                                              fontFamily: 'var(--font-serif)',
                                              fontWeight: '500',
                                              fontSize: '20px',
                                              lineHeight: '26px',
                                            }}
                                          >
                                            Quatre décennies, une même inquiétude
                                          </h2>
                                          <span style={{ fontSize: '12px', color: 'var(--content-secondary-enable)' }}>
                                            Faites défiler dans le cadre ↓
                                          </span>
                                        </div>
                                        <div
                                          ref={v.scrRef}
                                          onScroll={v.onScrolly}
                                          data-ownscroll="1"
                                          style={{
                                            position: 'relative',
                                            height: '420px',
                                            overflowY: 'auto',
                                            borderRadius: '4px',
                                            background: 'var(--background-static-dark-raised)',
                                          }}
                                        >
                                          <div
                                            style={{
                                              position: 'sticky',
                                              top: '0',
                                              height: '420px',
                                              marginBottom: '-420px',
                                              overflow: 'hidden',
                                            }}
                                          >
                                            {(v.scrolly || []).map((sy17, i17) => (
                                              <Fragment key={i17}>
                                                <img
                                                  src={sy17?.img}
                                                  alt=""
                                                  style={{
                                                    position: 'absolute',
                                                    inset: '0',
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    opacity: `${s(sy17?.op)}`,
                                                    transform: `scale(${s(sy17?.sc)})`,
                                                    transition: 'opacity .6s, transform 6s',
                                                  }}
                                                />
                                              </Fragment>
                                            ))}
                                            <div
                                              aria-hidden="true"
                                              style={{
                                                position: 'absolute',
                                                inset: '0',
                                                background:
                                                  'linear-gradient(180deg, #17171666 0%, #17171600 40%, #171716AA 100%)',
                                              }}
                                            />
                                            <span
                                              style={{
                                                position: 'absolute',
                                                left: '16px',
                                                top: '14px',
                                                fontFamily: 'var(--font-serif)',
                                                fontSize: '44px',
                                                lineHeight: '46px',
                                                fontWeight: '500',
                                                color: 'var(--content-static-light)',
                                              }}
                                            >
                                              {t(v.scrYear)}
                                            </span>
                                            <div
                                              style={{
                                                position: 'absolute',
                                                right: '14px',
                                                top: '18px',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '4px',
                                              }}
                                            >
                                              {(v.scrolly || []).map((sy18, i18) => (
                                                <Fragment key={i18}>
                                                  <span
                                                    style={{
                                                      width: '4px',
                                                      height: `${s(sy18?.dot)}px`,
                                                      borderRadius: '9999px',
                                                      background: 'var(--content-static-light)',
                                                      transition: 'height .3s',
                                                    }}
                                                  />
                                                </Fragment>
                                              ))}
                                            </div>
                                          </div>
                                          <div
                                            style={{
                                              position: 'relative',
                                              padding: '300px 0 120px',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '260px',
                                            }}
                                          >
                                            {(v.scrolly || []).map((sy19, i19) => (
                                              <Fragment key={i19}>
                                                <div
                                                  style={{
                                                    margin: '0 40px 0 auto',
                                                    width: '300px',
                                                    padding: '14px 16px',
                                                    borderRadius: '4px',
                                                    background: 'var(--background-page-base)',
                                                    boxShadow: 'var(--shadow-lg)',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '6px',
                                                  }}
                                                >
                                                  <span
                                                    style={{
                                                      fontSize: '12px',
                                                      fontWeight: '700',
                                                      color: 'var(--content-primary-enable)',
                                                    }}
                                                  >
                                                    {t(sy19?.date)}
                                                  </span>
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-serif)',
                                                      fontSize: '15px',
                                                      lineHeight: '22px',
                                                    }}
                                                  >
                                                    {t(sy19?.text)}
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                      </div>
                                    </>
                                  ) : null}
                                  {v.slot_scrolly?.sugg ? (
                                    <>
                                      <div
                                        data-mod="scrolly"
                                        style={{
                                          margin: '4px 0',
                                          padding: '8px 12px',
                                          border: '1px dashed var(--border-base-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '10px',
                                          fontSize: '13px',
                                          color: 'var(--content-secondary-enable)',
                                        }}
                                      >
                                        <span style={{ flex: '1' }}>
                                          Suggestion de l’agent ici:
                                          <strong style={{ color: 'var(--content-base-enable)' }}>
                                            Scrollytelling
                                          </strong>
                                        </span>
                                        <button
                                          onClick={v.slot_scrolly?.toggle}
                                          style={{
                                            height: '26px',
                                            padding: '0 10px',
                                            border: '0',
                                            borderRadius: '9999px',
                                            background: 'var(--background-invert-enable)',
                                            color: 'var(--content-invert-enable)',
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          Ajouter
                                        </button>
                                      </div>
                                    </>
                                  ) : null}
                                  {(v.seg2 || []).map((a20, i20) => (
                                    <Fragment key={i20}>
                                      {a20?.isH ? (
                                        <>
                                          <h3
                                            style={{
                                              margin: '6px 0 0',
                                              fontFamily: 'var(--font-sans)',
                                              fontWeight: '600',
                                              fontSize: '17px',
                                              lineHeight: '23px',
                                            }}
                                          >
                                            {t(a20?.text)}
                                          </h3>
                                        </>
                                      ) : null}
                                      {a20?.isP ? (
                                        <>
                                          <p
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-serif)',
                                              fontSize: '16px',
                                              lineHeight: '24px',
                                            }}
                                          >
                                            {t(a20?.text)}
                                          </p>
                                        </>
                                      ) : null}
                                      {a20?.isI ? (
                                        <>
                                          <figure
                                            style={{
                                              margin: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <img src={a20?.img} alt="" style={{ width: '100%', display: 'block' }} />
                                            <figcaption
                                              style={{
                                                fontSize: '11px',
                                                lineHeight: '15px',
                                                color: 'var(--content-secondary-enable)',
                                              }}
                                            >
                                              {t(a20?.text)}
                                            </figcaption>
                                          </figure>
                                        </>
                                      ) : null}
                                      {a20?.isT ? (
                                        <>
                                          <div
                                            style={{
                                              padding: '14px 16px',
                                              background: 'var(--background-secondary-enable)',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '6px',
                                            }}
                                          >
                                            <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                              {t(a20?.text)}
                                            </span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-serif)',
                                                fontSize: '14px',
                                                lineHeight: '21px',
                                              }}
                                            >
                                              {t(a20?.sub)}
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                    </Fragment>
                                  ))}
                                  {v.slot_chart?.on ? (
                                    <>
                                      <div
                                        data-mod="chart"
                                        className="lt-up"
                                        style={{
                                          margin: '8px -14px',
                                          padding: '14px',
                                          border: '2px dashed var(--background-primary-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '12px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <span
                                            style={{
                                              height: '22px',
                                              padding: '0 8px',
                                              borderRadius: '9999px',
                                              background: 'var(--background-primary-enable)',
                                              color: 'var(--content-static-light)',
                                              fontSize: '11px',
                                              fontWeight: '700',
                                              letterSpacing: '.04em',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                            }}
                                          >
                                            MODULE IA · GRAPHIQUE ANNOTÉ
                                          </span>
                                          <span
                                            style={{
                                              flex: '1',
                                              fontSize: '12px',
                                              color: 'var(--content-secondary-enable)',
                                            }}
                                          >
                                            {t(v.slot_chart?.uses)}
                                          </span>
                                          <button
                                            onClick={v.slot_chart?.toggle}
                                            style={{
                                              height: '26px',
                                              padding: '0 10px',
                                              border: '1px solid var(--border-base-enable)',
                                              borderRadius: '9999px',
                                              background: 'var(--background-page-base)',
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: '12px',
                                              fontWeight: '600',
                                              color: 'var(--content-base-enable)',
                                              cursor: 'pointer',
                                            }}
                                          >
                                            Retirer
                                          </button>
                                        </div>
                                        <h2
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-serif)',
                                            fontWeight: '500',
                                            fontSize: '20px',
                                            lineHeight: '26px',
                                          }}
                                        >
                                          Le chômage des jeunes, trente ans de hauts et de bas
                                        </h2>
                                        <div style={{ position: 'relative' }}>
                                          <img
                                            src="media/1110ecb8f8af262834f893e546879fd7.jpg"
                                            alt="Taux de chômage des jeunes depuis les années 1990, chiffres du BIT et du SECO"
                                            style={{ width: '100%', display: 'block' }}
                                          />
                                          {(v.chartPins || []).map((cp21, i21) => (
                                            <Fragment key={i21}>
                                              <button
                                                onClick={cp21?.go}
                                                aria-label={cp21?.aria}
                                                style={css(cp21?.style)}
                                              >
                                                {t(cp21?.n)}
                                              </button>
                                            </Fragment>
                                          ))}
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                          {(v.chartPins || []).map((cp22, i22) => (
                                            <Fragment key={i22}>
                                              <div onClick={cp22?.go} style={css(cp22?.row)}>
                                                <span
                                                  style={{
                                                    width: '22px',
                                                    height: '22px',
                                                    flex: 'none',
                                                    borderRadius: '9999px',
                                                    background: 'var(--background-primary-enable)',
                                                    color: 'var(--content-static-light)',
                                                    fontSize: '12px',
                                                    fontWeight: '700',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                  }}
                                                >
                                                  {t(cp22?.n)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontFamily: 'var(--font-serif)',
                                                    fontSize: '15px',
                                                    lineHeight: '21px',
                                                  }}
                                                >
                                                  <strong>{t(cp22?.year)}</strong>· {t(cp22?.text)}
                                                </span>
                                              </div>
                                            </Fragment>
                                          ))}
                                        </div>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          Graphique: Etienne Meyer-Vacherand · Sources: BIT, SECO · annotations
                                          proposées par l’agent, à valider
                                        </span>
                                      </div>
                                    </>
                                  ) : null}
                                  {v.slot_chart?.sugg ? (
                                    <>
                                      <div
                                        data-mod="chart"
                                        style={{
                                          margin: '4px 0',
                                          padding: '8px 12px',
                                          border: '1px dashed var(--border-base-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '10px',
                                          fontSize: '13px',
                                          color: 'var(--content-secondary-enable)',
                                        }}
                                      >
                                        <span style={{ flex: '1' }}>
                                          Suggestion de l’agent ici:
                                          <strong style={{ color: 'var(--content-base-enable)' }}>
                                            Graphique annoté
                                          </strong>
                                        </span>
                                        <button
                                          onClick={v.slot_chart?.toggle}
                                          style={{
                                            height: '26px',
                                            padding: '0 10px',
                                            border: '0',
                                            borderRadius: '9999px',
                                            background: 'var(--background-invert-enable)',
                                            color: 'var(--content-invert-enable)',
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          Ajouter
                                        </button>
                                      </div>
                                    </>
                                  ) : null}
                                  {v.chartOrig ? (
                                    <>
                                      <figure
                                        style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}
                                      >
                                        <img
                                          src="media/1110ecb8f8af262834f893e546879fd7.jpg"
                                          alt=""
                                          style={{ width: '100%', display: 'block' }}
                                        />
                                        <figcaption
                                          style={{
                                            fontSize: '11px',
                                            lineHeight: '15px',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          Taux de chômage des jeunes, des années 1990 à nos jours. Graphique: Etienne
                                          Meyer-Vacherand / Sources: BIT, SECO
                                        </figcaption>
                                      </figure>
                                    </>
                                  ) : null}
                                  {(v.seg3 || []).map((a23, i23) => (
                                    <Fragment key={i23}>
                                      {a23?.isH ? (
                                        <>
                                          <h3
                                            style={{
                                              margin: '6px 0 0',
                                              fontFamily: 'var(--font-sans)',
                                              fontWeight: '600',
                                              fontSize: '17px',
                                              lineHeight: '23px',
                                            }}
                                          >
                                            {t(a23?.text)}
                                          </h3>
                                        </>
                                      ) : null}
                                      {a23?.isP ? (
                                        <>
                                          <p
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-serif)',
                                              fontSize: '16px',
                                              lineHeight: '24px',
                                            }}
                                          >
                                            {t(a23?.text)}
                                          </p>
                                        </>
                                      ) : null}
                                      {a23?.isI ? (
                                        <>
                                          <figure
                                            style={{
                                              margin: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <img src={a23?.img} alt="" style={{ width: '100%', display: 'block' }} />
                                            <figcaption
                                              style={{
                                                fontSize: '11px',
                                                lineHeight: '15px',
                                                color: 'var(--content-secondary-enable)',
                                              }}
                                            >
                                              {t(a23?.text)}
                                            </figcaption>
                                          </figure>
                                        </>
                                      ) : null}
                                      {a23?.isT ? (
                                        <>
                                          <div
                                            style={{
                                              padding: '14px 16px',
                                              background: 'var(--background-secondary-enable)',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '6px',
                                            }}
                                          >
                                            <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                              {t(a23?.text)}
                                            </span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-serif)',
                                                fontSize: '14px',
                                                lineHeight: '21px',
                                              }}
                                            >
                                              {t(a23?.sub)}
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                    </Fragment>
                                  ))}
                                  {v.slot_arch?.on ? (
                                    <>
                                      <div
                                        data-mod="arch"
                                        className="lt-up"
                                        style={{
                                          margin: '8px -14px',
                                          padding: '14px',
                                          border: '2px dashed var(--background-primary-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '12px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <span
                                            style={{
                                              height: '22px',
                                              padding: '0 8px',
                                              borderRadius: '9999px',
                                              background: 'var(--background-primary-enable)',
                                              color: 'var(--content-static-light)',
                                              fontSize: '11px',
                                              fontWeight: '700',
                                              letterSpacing: '.04em',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                            }}
                                          >
                                            MODULE IA · VOIX D’ARCHIVES
                                          </span>
                                          <span
                                            style={{
                                              flex: '1',
                                              fontSize: '12px',
                                              color: 'var(--content-secondary-enable)',
                                            }}
                                          >
                                            {t(v.slot_arch?.uses)}
                                          </span>
                                          <button
                                            onClick={v.slot_arch?.toggle}
                                            style={{
                                              height: '26px',
                                              padding: '0 10px',
                                              border: '1px solid var(--border-base-enable)',
                                              borderRadius: '9999px',
                                              background: 'var(--background-page-base)',
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: '12px',
                                              fontWeight: '600',
                                              color: 'var(--content-base-enable)',
                                              cursor: 'pointer',
                                            }}
                                          >
                                            Retirer
                                          </button>
                                        </div>
                                        <h2
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-serif)',
                                            fontWeight: '500',
                                            fontSize: '20px',
                                            lineHeight: '26px',
                                          }}
                                        >
                                          Ce qu’en disaient nos journaux
                                        </h2>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                          {(v.clips || []).map((cl24, i24) => (
                                            <Fragment key={i24}>
                                              <div style={css(cl24?.box)}>
                                                <span
                                                  style={{
                                                    fontFamily: 'var(--font-serif)',
                                                    fontSize: '13px',
                                                    fontWeight: '700',
                                                    letterSpacing: '.02em',
                                                    textTransform: 'uppercase',
                                                    borderBottom: '2px solid currentColor',
                                                    paddingBottom: '4px',
                                                  }}
                                                >
                                                  {t(cl24?.paper)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontFamily: 'var(--font-serif)',
                                                    fontSize: '17px',
                                                    lineHeight: '23px',
                                                  }}
                                                >
                                                  {t(cl24?.quote)}
                                                </span>
                                                <span
                                                  style={{ fontSize: '12px', color: 'var(--content-secondary-enable)' }}
                                                >
                                                  {t(cl24?.meta)}
                                                </span>
                                              </div>
                                            </Fragment>
                                          ))}
                                        </div>
                                      </div>
                                    </>
                                  ) : null}
                                  {v.slot_arch?.sugg ? (
                                    <>
                                      <div
                                        data-mod="arch"
                                        style={{
                                          margin: '4px 0',
                                          padding: '8px 12px',
                                          border: '1px dashed var(--border-base-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '10px',
                                          fontSize: '13px',
                                          color: 'var(--content-secondary-enable)',
                                        }}
                                      >
                                        <span style={{ flex: '1' }}>
                                          Suggestion de l’agent ici:
                                          <strong style={{ color: 'var(--content-base-enable)' }}>
                                            Voix d’archives
                                          </strong>
                                        </span>
                                        <button
                                          onClick={v.slot_arch?.toggle}
                                          style={{
                                            height: '26px',
                                            padding: '0 10px',
                                            border: '0',
                                            borderRadius: '9999px',
                                            background: 'var(--background-invert-enable)',
                                            color: 'var(--content-invert-enable)',
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          Ajouter
                                        </button>
                                      </div>
                                    </>
                                  ) : null}
                                  {(v.seg4 || []).map((a25, i25) => (
                                    <Fragment key={i25}>
                                      {a25?.isH ? (
                                        <>
                                          <h3
                                            style={{
                                              margin: '6px 0 0',
                                              fontFamily: 'var(--font-sans)',
                                              fontWeight: '600',
                                              fontSize: '17px',
                                              lineHeight: '23px',
                                            }}
                                          >
                                            {t(a25?.text)}
                                          </h3>
                                        </>
                                      ) : null}
                                      {a25?.isP ? (
                                        <>
                                          <p
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-serif)',
                                              fontSize: '16px',
                                              lineHeight: '24px',
                                            }}
                                          >
                                            {t(a25?.text)}
                                          </p>
                                        </>
                                      ) : null}
                                      {a25?.isI ? (
                                        <>
                                          <figure
                                            style={{
                                              margin: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <img src={a25?.img} alt="" style={{ width: '100%', display: 'block' }} />
                                            <figcaption
                                              style={{
                                                fontSize: '11px',
                                                lineHeight: '15px',
                                                color: 'var(--content-secondary-enable)',
                                              }}
                                            >
                                              {t(a25?.text)}
                                            </figcaption>
                                          </figure>
                                        </>
                                      ) : null}
                                      {a25?.isT ? (
                                        <>
                                          <div
                                            style={{
                                              padding: '14px 16px',
                                              background: 'var(--background-secondary-enable)',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '6px',
                                            }}
                                          >
                                            <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                              {t(a25?.text)}
                                            </span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-serif)',
                                                fontSize: '14px',
                                                lineHeight: '21px',
                                              }}
                                            >
                                              {t(a25?.sub)}
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                    </Fragment>
                                  ))}
                                  {v.slot_wit?.on ? (
                                    <>
                                      <div
                                        data-mod="wit"
                                        className="lt-up"
                                        style={{
                                          margin: '8px -14px',
                                          padding: '14px',
                                          border: '2px dashed var(--background-primary-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '12px',
                                        }}
                                      >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <span
                                            style={{
                                              height: '22px',
                                              padding: '0 8px',
                                              borderRadius: '9999px',
                                              background: 'var(--background-primary-enable)',
                                              color: 'var(--content-static-light)',
                                              fontSize: '11px',
                                              fontWeight: '700',
                                              letterSpacing: '.04em',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                            }}
                                          >
                                            MODULE IA · TROIS GÉNÉRATIONS
                                          </span>
                                          <span
                                            style={{
                                              flex: '1',
                                              fontSize: '12px',
                                              color: 'var(--content-secondary-enable)',
                                            }}
                                          >
                                            {t(v.slot_wit?.uses)}
                                          </span>
                                          <button
                                            onClick={v.slot_wit?.toggle}
                                            style={{
                                              height: '26px',
                                              padding: '0 10px',
                                              border: '1px solid var(--border-base-enable)',
                                              borderRadius: '9999px',
                                              background: 'var(--background-page-base)',
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: '12px',
                                              fontWeight: '600',
                                              color: 'var(--content-base-enable)',
                                              cursor: 'pointer',
                                            }}
                                          >
                                            Retirer
                                          </button>
                                        </div>
                                        <h2
                                          style={{
                                            margin: '0',
                                            fontFamily: 'var(--font-serif)',
                                            fontWeight: '500',
                                            fontSize: '20px',
                                            lineHeight: '26px',
                                          }}
                                        >
                                          Trois générations racontent
                                        </h2>
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(3, 1fr)',
                                            gap: '10px',
                                          }}
                                        >
                                          {(v.wits || []).map((wt26, i26) => (
                                            <Fragment key={i26}>
                                              <div
                                                style={{
                                                  padding: '14px',
                                                  borderRadius: '6px',
                                                  background: 'var(--background-secondary-enable)',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '8px',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    alignSelf: 'flex-start',
                                                    height: '22px',
                                                    padding: '0 8px',
                                                    borderRadius: '9999px',
                                                    background: 'var(--background-invert-enable)',
                                                    color: 'var(--content-invert-enable)',
                                                    fontSize: '11px',
                                                    fontWeight: '600',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                  }}
                                                >
                                                  {t(wt26?.gen)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontFamily: 'var(--font-serif)',
                                                    fontSize: '16px',
                                                    lineHeight: '22px',
                                                  }}
                                                >
                                                  {t(wt26?.quote)}
                                                </span>
                                                <span style={{ fontSize: '12px', fontWeight: '600' }}>
                                                  {t(wt26?.who)}
                                                </span>
                                                <span
                                                  style={{ fontSize: '12px', color: 'var(--content-secondary-enable)' }}
                                                >
                                                  Écouter · 0:40 · voix de synthèse
                                                </span>
                                              </div>
                                            </Fragment>
                                          ))}
                                        </div>
                                      </div>
                                    </>
                                  ) : null}
                                  {v.slot_wit?.sugg ? (
                                    <>
                                      <div
                                        data-mod="wit"
                                        style={{
                                          margin: '4px 0',
                                          padding: '8px 12px',
                                          border: '1px dashed var(--border-base-enable)',
                                          borderRadius: '8px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '10px',
                                          fontSize: '13px',
                                          color: 'var(--content-secondary-enable)',
                                        }}
                                      >
                                        <span style={{ flex: '1' }}>
                                          Suggestion de l’agent ici:
                                          <strong style={{ color: 'var(--content-base-enable)' }}>
                                            Trois générations
                                          </strong>
                                        </span>
                                        <button
                                          onClick={v.slot_wit?.toggle}
                                          style={{
                                            height: '26px',
                                            padding: '0 10px',
                                            border: '0',
                                            borderRadius: '9999px',
                                            background: 'var(--background-invert-enable)',
                                            color: 'var(--content-invert-enable)',
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          Ajouter
                                        </button>
                                      </div>
                                    </>
                                  ) : null}
                                  {(v.seg5 || []).map((a27, i27) => (
                                    <Fragment key={i27}>
                                      {a27?.isH ? (
                                        <>
                                          <h3
                                            style={{
                                              margin: '6px 0 0',
                                              fontFamily: 'var(--font-sans)',
                                              fontWeight: '600',
                                              fontSize: '17px',
                                              lineHeight: '23px',
                                            }}
                                          >
                                            {t(a27?.text)}
                                          </h3>
                                        </>
                                      ) : null}
                                      {a27?.isP ? (
                                        <>
                                          <p
                                            style={{
                                              margin: '0',
                                              fontFamily: 'var(--font-serif)',
                                              fontSize: '16px',
                                              lineHeight: '24px',
                                            }}
                                          >
                                            {t(a27?.text)}
                                          </p>
                                        </>
                                      ) : null}
                                      {a27?.isI ? (
                                        <>
                                          <figure
                                            style={{
                                              margin: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <img src={a27?.img} alt="" style={{ width: '100%', display: 'block' }} />
                                            <figcaption
                                              style={{
                                                fontSize: '11px',
                                                lineHeight: '15px',
                                                color: 'var(--content-secondary-enable)',
                                              }}
                                            >
                                              {t(a27?.text)}
                                            </figcaption>
                                          </figure>
                                        </>
                                      ) : null}
                                      {a27?.isT ? (
                                        <>
                                          <div
                                            style={{
                                              padding: '14px 16px',
                                              background: 'var(--background-secondary-enable)',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '6px',
                                            }}
                                          >
                                            <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                              {t(a27?.text)}
                                            </span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-serif)',
                                                fontSize: '14px',
                                                lineHeight: '21px',
                                              }}
                                            >
                                              {t(a27?.sub)}
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </>
                        ) : null}
                        {v.isSocial ? (
                          <>
                            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                              <span
                                style={{
                                  fontSize: '12px',
                                  lineHeight: '16px',
                                  fontWeight: '600',
                                  letterSpacing: '.04em',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                INSTAGRAM · CARROUSEL 4:5 · {t(v.nSlides)} VISUELS · CLIQUEZ UN VISUEL POUR CHANGER SON
                                FOND
                              </span>
                              <div style={{ display: 'flex', gap: '10px', overflowX: 'auto' }}>
                                {(v.slides || []).map((sl28, i28) => (
                                  <Fragment key={i28}>
                                    <button onClick={sl28?.pick} aria-pressed={sl28?.on} style={css(sl28?.box)}>
                                      {sl28?.isImg ? (
                                        <>
                                          <img
                                            src={sl28?.src}
                                            alt=""
                                            style={{
                                              position: 'absolute',
                                              inset: '0',
                                              width: '100%',
                                              height: '100%',
                                              objectFit: 'cover',
                                              filter: 'grayscale(.2) brightness(.62)',
                                            }}
                                          />
                                        </>
                                      ) : null}
                                      {sl28?.isVid ? (
                                        <>
                                          <video
                                            src={sl28?.src}
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            preload="auto"
                                            style={{
                                              position: 'absolute',
                                              inset: '0',
                                              width: '100%',
                                              height: '100%',
                                              objectFit: 'cover',
                                              filter: 'brightness(.62)',
                                            }}
                                          />
                                        </>
                                      ) : null}
                                      {sl28?.isVid ? (
                                        <>
                                          <span
                                            style={{
                                              position: 'absolute',
                                              right: '8px',
                                              top: '8px',
                                              padding: '0 6px',
                                              borderRadius: '3px',
                                              background: 'var(--background-scrim)',
                                              fontSize: '10px',
                                              lineHeight: '16px',
                                              fontWeight: '700',
                                            }}
                                          >
                                            VIDÉO
                                          </span>
                                        </>
                                      ) : null}
                                      <div
                                        style={{
                                          position: 'absolute',
                                          left: '12px',
                                          right: '12px',
                                          bottom: '30px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '4px',
                                          textAlign: 'left',
                                        }}
                                      >
                                        <span
                                          style={{
                                            fontFamily: 'var(--font-serif)',
                                            fontSize: '34px',
                                            lineHeight: '36px',
                                            fontWeight: '500',
                                          }}
                                        >
                                          {t(sl28?.big)}
                                        </span>
                                        <span style={{ fontSize: '13px', lineHeight: '17px', fontWeight: '600' }}>
                                          {t(sl28?.text)}
                                        </span>
                                      </div>
                                      <span
                                        style={{
                                          position: 'absolute',
                                          left: '12px',
                                          bottom: '10px',
                                          fontSize: '10px',
                                          fontWeight: '700',
                                          letterSpacing: '.08em',
                                        }}
                                      >
                                        LE TEMPS · {t(sl28?.n)}
                                      </span>
                                    </button>
                                  </Fragment>
                                ))}
                              </div>
                              <div
                                style={{
                                  padding: '12px',
                                  borderRadius: '10px',
                                  background: 'var(--background-page-base)',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                }}
                              >
                                <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                  Fond du plan {t(v.pickName)}
                                </span>
                                <div role="tablist" aria-label="Source du fond" style={{ display: 'flex', gap: '4px' }}>
                                  {(v.bankTabs || []).map((bt29, i29) => (
                                    <Fragment key={i29}>
                                      <button
                                        role="tab"
                                        aria-selected={bt29?.on}
                                        onClick={bt29?.go}
                                        style={css(bt29?.style)}
                                      >
                                        {t(bt29?.label)}
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                                {v.bankIsSearch ? (
                                  <>
                                    <div
                                      style={{
                                        height: '34px',
                                        padding: '0 12px',
                                        border: '1px solid var(--border-base-enable)',
                                        borderRadius: '9999px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        fontSize: '13px',
                                        color: 'var(--content-tertiary-enable)',
                                      }}
                                    >
                                      Rechercher: jeunesse, archives, travail, manifestation…
                                    </div>
                                  </>
                                ) : null}
                                {v.bankIsUpload ? (
                                  <>
                                    <div
                                      style={{
                                        padding: '16px',
                                        border: '2px dashed var(--border-base-enable)',
                                        borderRadius: '10px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '8px',
                                        textAlign: 'center',
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontSize: '13px',
                                          lineHeight: '18px',
                                          color: 'var(--content-secondary-enable)',
                                        }}
                                      >
                                        Glissez une vidéo ou une image (MP4, MOV, JPG). Elle rejoint la banque avec les
                                        tags de l’article.
                                      </span>
                                      {v.upIdle ? (
                                        <>
                                          <button
                                            onClick={v.doUpload}
                                            style={{
                                              height: '34px',
                                              padding: '0 14px',
                                              border: '0',
                                              borderRadius: '9999px',
                                              background: 'var(--background-invert-enable)',
                                              color: 'var(--content-invert-enable)',
                                              fontFamily: 'var(--font-sans)',
                                              fontSize: '13px',
                                              fontWeight: '600',
                                              cursor: 'pointer',
                                            }}
                                          >
                                            Parcourir…
                                          </button>
                                        </>
                                      ) : null}
                                      {v.upBusy ? (
                                        <>
                                          <span
                                            style={{
                                              width: '100%',
                                              height: '4px',
                                              background: 'var(--background-secondary-enable)',
                                            }}
                                          >
                                            <span
                                              style={{
                                                display: 'block',
                                                height: '4px',
                                                width: `${s(v.upPct)}`,
                                                background: 'var(--background-primary-enable)',
                                                transition: 'width .3s',
                                              }}
                                            />
                                          </span>
                                          <span style={{ fontSize: '12px', color: 'var(--content-secondary-enable)' }}>
                                            Import de interview_lausanne.mp4…
                                          </span>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ) : null}
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                                  {(v.bankItems || []).map((bi30, i30) => (
                                    <Fragment key={i30}>
                                      <button onClick={bi30?.pick} aria-pressed={bi30?.on} style={css(bi30?.style)}>
                                        <span
                                          style={{
                                            position: 'relative',
                                            display: 'block',
                                            aspectRatio: '16 / 10',
                                            borderRadius: '4px',
                                            overflow: 'hidden',
                                          }}
                                        >
                                          {bi30?.hasThumb ? (
                                            <>
                                              <img
                                                src={bi30?.thumb}
                                                alt=""
                                                style={{
                                                  width: '100%',
                                                  height: '100%',
                                                  objectFit: 'cover',
                                                  display: 'block',
                                                }}
                                              />
                                            </>
                                          ) : null}
                                          {bi30?.isPlain ? (
                                            <>
                                              <span
                                                style={{
                                                  display: 'block',
                                                  width: '100%',
                                                  height: '100%',
                                                  background: 'var(--background-primary-enable)',
                                                }}
                                              />
                                            </>
                                          ) : null}
                                          {bi30?.isVid ? (
                                            <>
                                              <span
                                                style={{
                                                  position: 'absolute',
                                                  right: '4px',
                                                  bottom: '4px',
                                                  padding: '0 5px',
                                                  borderRadius: '3px',
                                                  background: 'var(--background-scrim)',
                                                  color: 'var(--content-static-light)',
                                                  fontSize: '10px',
                                                  lineHeight: '16px',
                                                  fontWeight: '600',
                                                }}
                                              >
                                                {t(bi30?.dur)}
                                              </span>
                                            </>
                                          ) : null}
                                        </span>
                                        <span style={{ fontSize: '11px', lineHeight: '14px', textAlign: 'left' }}>
                                          {t(bi30?.label)}
                                        </span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div
                                  style={{
                                    padding: '14px',
                                    borderRadius: '8px',
                                    background: 'var(--background-page-base)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '6px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: '12px',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    LÉGENDE INSTAGRAM
                                  </span>
                                  <span style={{ fontSize: '14px', lineHeight: '20px' }}>{t(v.igCaption)}</span>
                                </div>
                                <div
                                  style={{
                                    padding: '14px',
                                    borderRadius: '8px',
                                    background: 'var(--background-page-base)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '6px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: '12px',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    LINKEDIN
                                  </span>
                                  <span style={{ fontSize: '14px', lineHeight: '20px' }}>{t(v.liPost)}</span>
                                </div>
                              </div>
                              {v.rightsWarn ? (
                                <>
                                  <span
                                    style={{
                                      alignSelf: 'flex-start',
                                      padding: '4px 10px',
                                      borderRadius: '4px',
                                      background: 'var(--background-warning)',
                                      color: 'var(--content-warning)',
                                      fontSize: '12px',
                                      lineHeight: '16px',
                                    }}
                                  >
                                    Photo Lehman Brothers: droits limités au web, à vérifier avant publication sur les
                                    réseaux sociaux.
                                  </span>
                                </>
                              ) : null}
                            </div>
                          </>
                        ) : null}
                        {v.isShort ? (
                          <>
                            <div style={{ padding: '20px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 'none' }}>
                                <div
                                  style={{
                                    position: 'relative',
                                    width: '270px',
                                    height: '480px',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    background: '#0E0E0D',
                                    boxShadow: 'var(--shadow-lg)',
                                  }}
                                >
                                  {v.shotIsImg ? (
                                    <>
                                      <img
                                        src={v.shotSrc}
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
                                  {v.shotIsVid ? (
                                    <>
                                      <video
                                        src={v.shotSrc}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        preload="auto"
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
                                  <div
                                    aria-hidden="true"
                                    style={{
                                      position: 'absolute',
                                      inset: '0',
                                      background:
                                        'linear-gradient(180deg, #17171699 0%, #17171600 30%, #17171600 55%, #171716CC 100%)',
                                    }}
                                  />
                                  <span
                                    style={{
                                      position: 'absolute',
                                      left: '14px',
                                      top: '16px',
                                      fontSize: '11px',
                                      fontWeight: '700',
                                      letterSpacing: '.08em',
                                      color: 'var(--content-static-light)',
                                    }}
                                  >
                                    LE TEMPS · GÉNÉRATION Z
                                  </span>
                                  <span
                                    style={{
                                      position: 'absolute',
                                      left: '14px',
                                      right: '14px',
                                      top: '140px',
                                      fontFamily: 'var(--font-serif)',
                                      fontSize: '58px',
                                      lineHeight: '60px',
                                      fontWeight: '500',
                                      color: 'var(--content-static-light)',
                                      textShadow: '0 2px 12px #17171699',
                                    }}
                                  >
                                    {t(v.shortBig)}
                                  </span>
                                  <span
                                    style={{
                                      position: 'absolute',
                                      left: '14px',
                                      right: '14px',
                                      bottom: '40px',
                                      textAlign: 'center',
                                      padding: '4px 8px',
                                      borderRadius: '4px',
                                      background: 'var(--background-scrim)',
                                      color: 'var(--content-static-light)',
                                      fontSize: '15px',
                                      lineHeight: '20px',
                                      fontWeight: '600',
                                    }}
                                  >
                                    {t(v.shortSub)}
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      position: 'absolute',
                                      left: '14px',
                                      right: '14px',
                                      bottom: '18px',
                                      height: '3px',
                                      background: '#FFFFFF55',
                                    }}
                                  >
                                    <span
                                      style={{
                                        display: 'block',
                                        height: '3px',
                                        width: `${s(v.shortPct)}`,
                                        background: 'var(--content-static-light)',
                                      }}
                                    />
                                  </span>
                                </div>
                                <button
                                  onClick={v.shortPlay}
                                  style={{
                                    height: '36px',
                                    border: '1px solid var(--border-base-enable)',
                                    borderRadius: '9999px',
                                    background: 'var(--background-page-base)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '13px',
                                    fontWeight: '600',
                                    color: 'var(--content-base-enable)',
                                    cursor: 'pointer',
                                  }}
                                >
                                  {t(v.shortPlayLabel)}
                                </button>
                              </div>
                              <div
                                style={{
                                  flex: '1',
                                  minWidth: '0',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '8px',
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: '12px',
                                    lineHeight: '16px',
                                    fontWeight: '600',
                                    letterSpacing: '.04em',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                >
                                  PLANS · {t(v.shortDur)} · CLIQUEZ UN PLAN POUR CHANGER SON FOND
                                </span>
                                {(v.shortScript || []).map((sc31, i31) => (
                                  <Fragment key={i31}>
                                    <button onClick={sc31?.pick} style={css(sc31?.row)}>
                                      <img
                                        src={sc31?.thumb}
                                        alt=""
                                        style={{
                                          width: '34px',
                                          height: '52px',
                                          objectFit: 'cover',
                                          borderRadius: '4px',
                                          flex: 'none',
                                        }}
                                      />
                                      <span
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '2px',
                                          flex: '1',
                                          minWidth: '0',
                                        }}
                                      >
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            fontWeight: '600',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          {t(sc31?.t)} · {t(sc31?.bgLabel)}
                                        </span>
                                        <span style={{ fontSize: '13px', lineHeight: '18px' }}>{t(sc31?.text)}</span>
                                      </span>
                                    </button>
                                  </Fragment>
                                ))}
                                <div
                                  style={{
                                    marginTop: '6px',
                                    padding: '12px',
                                    borderRadius: '10px',
                                    background: 'var(--background-page-base)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                  }}
                                >
                                  <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                    Fond du plan {t(v.pickName)}
                                  </span>
                                  <div
                                    role="tablist"
                                    aria-label="Source du fond"
                                    style={{ display: 'flex', gap: '4px' }}
                                  >
                                    {(v.bankTabs || []).map((bt32, i32) => (
                                      <Fragment key={i32}>
                                        <button
                                          role="tab"
                                          aria-selected={bt32?.on}
                                          onClick={bt32?.go}
                                          style={css(bt32?.style)}
                                        >
                                          {t(bt32?.label)}
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                  {v.bankIsSearch ? (
                                    <>
                                      <div
                                        style={{
                                          height: '34px',
                                          padding: '0 12px',
                                          border: '1px solid var(--border-base-enable)',
                                          borderRadius: '9999px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          fontSize: '13px',
                                          color: 'var(--content-tertiary-enable)',
                                        }}
                                      >
                                        Rechercher: jeunesse, archives, travail, manifestation…
                                      </div>
                                    </>
                                  ) : null}
                                  {v.bankIsUpload ? (
                                    <>
                                      <div
                                        style={{
                                          padding: '16px',
                                          border: '2px dashed var(--border-base-enable)',
                                          borderRadius: '10px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          alignItems: 'center',
                                          gap: '8px',
                                          textAlign: 'center',
                                        }}
                                      >
                                        <span
                                          style={{
                                            fontSize: '13px',
                                            lineHeight: '18px',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          Glissez une vidéo ou une image (MP4, MOV, JPG). Elle rejoint la banque avec
                                          les tags de l’article.
                                        </span>
                                        {v.upIdle ? (
                                          <>
                                            <button
                                              onClick={v.doUpload}
                                              style={{
                                                height: '34px',
                                                padding: '0 14px',
                                                border: '0',
                                                borderRadius: '9999px',
                                                background: 'var(--background-invert-enable)',
                                                color: 'var(--content-invert-enable)',
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: '13px',
                                                fontWeight: '600',
                                                cursor: 'pointer',
                                              }}
                                            >
                                              Parcourir…
                                            </button>
                                          </>
                                        ) : null}
                                        {v.upBusy ? (
                                          <>
                                            <span
                                              style={{
                                                width: '100%',
                                                height: '4px',
                                                background: 'var(--background-secondary-enable)',
                                              }}
                                            >
                                              <span
                                                style={{
                                                  display: 'block',
                                                  height: '4px',
                                                  width: `${s(v.upPct)}`,
                                                  background: 'var(--background-primary-enable)',
                                                  transition: 'width .3s',
                                                }}
                                              />
                                            </span>
                                            <span
                                              style={{ fontSize: '12px', color: 'var(--content-secondary-enable)' }}
                                            >
                                              Import de interview_lausanne.mp4…
                                            </span>
                                          </>
                                        ) : null}
                                      </div>
                                    </>
                                  ) : null}
                                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                                    {(v.bankItems || []).map((bi33, i33) => (
                                      <Fragment key={i33}>
                                        <button onClick={bi33?.pick} aria-pressed={bi33?.on} style={css(bi33?.style)}>
                                          <span
                                            style={{
                                              position: 'relative',
                                              display: 'block',
                                              aspectRatio: '16 / 10',
                                              borderRadius: '4px',
                                              overflow: 'hidden',
                                            }}
                                          >
                                            {bi33?.hasThumb ? (
                                              <>
                                                <img
                                                  src={bi33?.thumb}
                                                  alt=""
                                                  style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    display: 'block',
                                                  }}
                                                />
                                              </>
                                            ) : null}
                                            {bi33?.isPlain ? (
                                              <>
                                                <span
                                                  style={{
                                                    display: 'block',
                                                    width: '100%',
                                                    height: '100%',
                                                    background: 'var(--background-primary-enable)',
                                                  }}
                                                />
                                              </>
                                            ) : null}
                                            {bi33?.isVid ? (
                                              <>
                                                <span
                                                  style={{
                                                    position: 'absolute',
                                                    right: '4px',
                                                    bottom: '4px',
                                                    padding: '0 5px',
                                                    borderRadius: '3px',
                                                    background: 'var(--background-scrim)',
                                                    color: 'var(--content-static-light)',
                                                    fontSize: '10px',
                                                    lineHeight: '16px',
                                                    fontWeight: '600',
                                                  }}
                                                >
                                                  {t(bi33?.dur)}
                                                </span>
                                              </>
                                            ) : null}
                                          </span>
                                          <span style={{ fontSize: '11px', lineHeight: '14px', textAlign: 'left' }}>
                                            {t(bi33?.label)}
                                          </span>
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </>
                        ) : null}
                        {v.isAudio ? (
                          <>
                            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                              <div
                                style={{
                                  padding: '16px',
                                  borderRadius: '12px',
                                  background: 'var(--background-page-base)',
                                  boxShadow: 'var(--shadow-base)',
                                  display: 'flex',
                                  gap: '16px',
                                  alignItems: 'center',
                                }}
                              >
                                <img
                                  src={v.au?.cover}
                                  alt=""
                                  style={{
                                    width: '96px',
                                    height: '96px',
                                    borderRadius: '8px',
                                    objectFit: 'cover',
                                    flex: 'none',
                                  }}
                                />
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
                                      fontSize: '12px',
                                      lineHeight: '16px',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                      color: 'var(--content-primary-enable)',
                                    }}
                                  >
                                    {t(v.au?.kicker)}
                                  </span>
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-serif)',
                                      fontSize: '19px',
                                      lineHeight: '24px',
                                      fontWeight: '500',
                                    }}
                                  >
                                    {t(v.au?.title)}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: '12px',
                                      lineHeight: '16px',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    {t(v.au?.meta)}
                                  </span>
                                  <div
                                    aria-hidden="true"
                                    style={{ display: 'flex', alignItems: 'center', gap: '2px', height: '32px' }}
                                  >
                                    {(v.au?.wave || []).map((wv34, i34) => (
                                      <Fragment key={i34}>
                                        <span
                                          style={{
                                            flex: '1',
                                            height: `${s(wv34?.h)}px`,
                                            borderRadius: '2px',
                                            background: `${s(wv34?.bg)}`,
                                          }}
                                        />
                                      </Fragment>
                                    ))}
                                  </div>
                                </div>
                                <button
                                  onClick={v.togglePlay}
                                  aria-label={v.playLabel}
                                  style={{
                                    width: '52px',
                                    height: '52px',
                                    flex: 'none',
                                    border: '0',
                                    borderRadius: '9999px',
                                    background: 'var(--background-invert-enable)',
                                    color: 'var(--content-invert-enable)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  {v.playing ? (
                                    <>
                                      <DS.Glyph name="Pause" size="22" />
                                    </>
                                  ) : null}
                                  {v.paused ? (
                                    <>
                                      <DS.Glyph name="Play" size="22" />
                                    </>
                                  ) : null}
                                </button>
                              </div>
                              <span
                                style={{
                                  fontSize: '12px',
                                  lineHeight: '16px',
                                  fontWeight: '600',
                                  letterSpacing: '.04em',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                {t(v.au?.listTitle)} · {t(v.au?.time)}
                              </span>
                              {(v.au?.lines || []).map((ln35, i35) => (
                                <Fragment key={i35}>
                                  <div style={css(ln35?.row)}>
                                    {ln35?.hasWho ? (
                                      <>
                                        <span
                                          style={{
                                            width: '70px',
                                            flex: 'none',
                                            fontSize: '12px',
                                            lineHeight: '22px',
                                            fontWeight: '600',
                                            color: 'var(--content-secondary-enable)',
                                          }}
                                        >
                                          {t(ln35?.who)}
                                        </span>
                                      </>
                                    ) : null}
                                    <span
                                      style={{
                                        flex: '1',
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '15px',
                                        lineHeight: '22px',
                                      }}
                                    >
                                      {t(ln35?.text)}
                                    </span>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                        {v.isPod ? (
                          <>
                            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                              <div
                                style={{
                                  padding: '16px',
                                  borderRadius: '12px',
                                  background: 'var(--background-static-dark-raised)',
                                  color: 'var(--content-static-light)',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '14px',
                                }}
                              >
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                  <div
                                    style={{
                                      position: 'relative',
                                      width: '112px',
                                      height: '112px',
                                      flex: 'none',
                                      borderRadius: '8px',
                                      overflow: 'hidden',
                                      background: 'var(--background-primary-enable)',
                                    }}
                                  >
                                    <img
                                      src="media/8615513cc3c892673db270b9b3b7c4b2.jpg"
                                      alt=""
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        opacity: '.45',
                                        filter: 'grayscale(1)',
                                      }}
                                    />
                                    <span
                                      style={{
                                        position: 'absolute',
                                        left: '10px',
                                        right: '10px',
                                        bottom: '10px',
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '16px',
                                        lineHeight: '18px',
                                        fontWeight: '500',
                                      }}
                                    >
                                      Le Temps d’une génération
                                    </span>
                                    <span
                                      style={{
                                        position: 'absolute',
                                        left: '10px',
                                        top: '8px',
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        letterSpacing: '.08em',
                                      }}
                                    >
                                      PODCAST
                                    </span>
                                  </div>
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
                                        fontSize: '12px',
                                        lineHeight: '16px',
                                        fontWeight: '600',
                                        letterSpacing: '.04em',
                                        opacity: '.8',
                                      }}
                                    >
                                      ÉPISODE 3 · 25 NOVEMBRE 2026 · {t(v.pod?.total)}
                                    </span>
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '22px',
                                        lineHeight: '27px',
                                        fontWeight: '500',
                                      }}
                                    >
                                      «C’était mieux avant?» Cinquante ans de crises racontées par les archives
                                    </span>
                                    <span
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        fontSize: '13px',
                                        lineHeight: '18px',
                                      }}
                                    >
                                      {v.pod?.liveOn ? (
                                        <>
                                          <span
                                            aria-hidden="true"
                                            style={{
                                              display: 'inline-flex',
                                              alignItems: 'flex-end',
                                              gap: '2px',
                                              height: '14px',
                                            }}
                                          >
                                            <span className="lt-eq" />
                                            <span className="lt-eq" style={{ animationDelay: '-.3s' }} />
                                            <span className="lt-eq" style={{ animationDelay: '-.6s' }} />
                                          </span>
                                        </>
                                      ) : null}
                                      {t(v.pod?.curWho)}
                                    </span>
                                  </div>
                                </div>
                                <div style={{ position: 'relative' }}>
                                  <div
                                    aria-hidden="true"
                                    style={{ display: 'flex', alignItems: 'center', gap: '2px', height: '48px' }}
                                  >
                                    {(v.pod?.wave || []).map((wv36, i36) => (
                                      <Fragment key={i36}>
                                        <span
                                          style={{
                                            flex: '1',
                                            height: `${s(wv36?.h)}px`,
                                            borderRadius: '2px',
                                            background: `${s(wv36?.bg)}`,
                                            opacity: `${s(wv36?.op)}`,
                                          }}
                                        />
                                      </Fragment>
                                    ))}
                                  </div>
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      position: 'absolute',
                                      top: '-4px',
                                      bottom: '-4px',
                                      left: `${s(v.pod?.pct)}`,
                                      width: '2px',
                                      background: 'var(--content-static-light)',
                                    }}
                                  />
                                  {(v.pod?.chapters || []).map((ch37, i37) => (
                                    <Fragment key={i37}>
                                      <span
                                        aria-hidden="true"
                                        style={{
                                          position: 'absolute',
                                          bottom: '-8px',
                                          left: `${s(ch37?.left)}`,
                                          width: '6px',
                                          height: '6px',
                                          marginLeft: '-3px',
                                          borderRadius: '9999px',
                                          background: 'var(--content-static-light)',
                                        }}
                                      />
                                    </Fragment>
                                  ))}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <span style={{ width: '44px', fontSize: '12px', fontVariantNumeric: 'tabular-nums' }}>
                                    {t(v.pod?.at)}
                                  </span>
                                  <span style={{ flex: '1' }} />
                                  <button
                                    onClick={v.pod?.back}
                                    aria-label="Reculer de 15 secondes"
                                    style={{
                                      height: '36px',
                                      padding: '0 10px',
                                      border: '0',
                                      borderRadius: '9999px',
                                      background: '#FFFFFF1F',
                                      color: 'var(--content-static-light)',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: '12px',
                                      fontWeight: '600',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    −15 s
                                  </button>
                                  <button
                                    onClick={v.togglePlay}
                                    aria-label={v.playLabel}
                                    style={{
                                      width: '52px',
                                      height: '52px',
                                      border: '0',
                                      borderRadius: '9999px',
                                      background: 'var(--content-static-light)',
                                      color: 'var(--background-static-dark-raised)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    {v.playing ? (
                                      <>
                                        <DS.Glyph name="Pause" size="22" />
                                      </>
                                    ) : null}
                                    {v.paused ? (
                                      <>
                                        <DS.Glyph name="Play" size="22" />
                                      </>
                                    ) : null}
                                  </button>
                                  <button
                                    onClick={v.pod?.fwd}
                                    aria-label="Avancer de 30 secondes"
                                    style={{
                                      height: '36px',
                                      padding: '0 10px',
                                      border: '0',
                                      borderRadius: '9999px',
                                      background: '#FFFFFF1F',
                                      color: 'var(--content-static-light)',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: '12px',
                                      fontWeight: '600',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    +30 s
                                  </button>
                                  <span style={{ flex: '1' }} />
                                  <button
                                    onClick={v.pod?.speed}
                                    aria-label="Vitesse de lecture"
                                    style={{
                                      height: '30px',
                                      padding: '0 10px',
                                      border: '1px solid #FFFFFF55',
                                      borderRadius: '9999px',
                                      background: 'transparent',
                                      color: 'var(--content-static-light)',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: '12px',
                                      fontWeight: '600',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    {t(v.pod?.speedLabel)}
                                  </button>
                                  <span
                                    style={{
                                      width: '44px',
                                      textAlign: 'right',
                                      fontSize: '12px',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {t(v.pod?.total)}
                                  </span>
                                </div>
                              </div>
                              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                <div
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '2px',
                                  }}
                                >
                                  <span
                                    style={{
                                      padding: '0 12px 4px',
                                      fontSize: '12px',
                                      lineHeight: '16px',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    SCRIPT · CLIQUEZ UNE RÉPLIQUE POUR L’ÉCOUTER
                                  </span>
                                  {(v.pod?.lines || []).map((ln38, i38) => (
                                    <Fragment key={i38}>
                                      <button onClick={ln38?.seek} style={css(ln38?.row)}>
                                        <span
                                          aria-hidden="true"
                                          style={{
                                            width: '28px',
                                            height: '28px',
                                            flex: 'none',
                                            borderRadius: '9999px',
                                            background: `${s(ln38?.avBg)}`,
                                            color: 'var(--content-static-light)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '12px',
                                            fontWeight: '700',
                                          }}
                                        >
                                          {t(ln38?.av)}
                                        </span>
                                        <span
                                          style={{
                                            flex: '1',
                                            minWidth: '0',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontSize: '12px',
                                              lineHeight: '16px',
                                              fontWeight: '600',
                                              color: 'var(--content-secondary-enable)',
                                            }}
                                          >
                                            {t(ln38?.who)} · {t(ln38?.t)}
                                          </span>
                                          <span style={css(ln38?.textStyle)}>{t(ln38?.text)}</span>
                                        </span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                                <div
                                  style={{
                                    width: '220px',
                                    flex: 'none',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '12px',
                                  }}
                                >
                                  <div
                                    style={{
                                      padding: '12px',
                                      borderRadius: '10px',
                                      background: 'var(--background-page-base)',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '4px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: '12px',
                                        fontWeight: '600',
                                        letterSpacing: '.04em',
                                        color: 'var(--content-secondary-enable)',
                                      }}
                                    >
                                      CHAPITRES
                                    </span>
                                    {(v.pod?.chapters || []).map((ch39, i39) => (
                                      <Fragment key={i39}>
                                        <button onClick={ch39?.seek} style={css(ch39?.style)}>
                                          <span
                                            style={{
                                              width: '36px',
                                              flex: 'none',
                                              fontSize: '12px',
                                              color: 'var(--content-secondary-enable)',
                                            }}
                                          >
                                            {t(ch39?.t)}
                                          </span>
                                          {t(ch39?.label)}
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                  <div
                                    style={{
                                      padding: '12px',
                                      borderRadius: '10px',
                                      background: 'var(--background-page-base)',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: '12px',
                                        fontWeight: '600',
                                        letterSpacing: '.04em',
                                        color: 'var(--content-secondary-enable)',
                                      }}
                                    >
                                      RÉGLAGES DE L’AGENT
                                    </span>
                                    <span style={{ fontSize: '12px' }}>Durée</span>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                      {(v.pod?.eps || []).map((e40, i40) => (
                                        <Fragment key={i40}>
                                          <button onClick={e40?.go} style={css(e40?.style)}>
                                            {t(e40?.label)}
                                          </button>
                                        </Fragment>
                                      ))}
                                    </div>
                                    <span style={{ fontSize: '12px' }}>Ton</span>
                                    <div style={{ display: 'flex', gap: '4px' }}>
                                      {(v.pod?.tones || []).map((tn41, i41) => (
                                        <Fragment key={i41}>
                                          <button onClick={tn41?.go} style={css(tn41?.style)}>
                                            {t(tn41?.label)}
                                          </button>
                                        </Fragment>
                                      ))}
                                    </div>
                                    <span
                                      style={{
                                        fontSize: '12px',
                                        lineHeight: '17px',
                                        color: 'var(--content-secondary-enable)',
                                      }}
                                    >
                                      Voix de synthèse «Claire» et «Marc» · témoignages et archives lus par une 3e voix
                                      · habillage et musiques de la bibliothèque Le Temps
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      padding: '12px',
                                      borderRadius: '10px',
                                      background: 'var(--background-page-base)',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '6px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: '12px',
                                        fontWeight: '600',
                                        letterSpacing: '.04em',
                                        color: 'var(--content-secondary-enable)',
                                      }}
                                    >
                                      NOTES D’ÉPISODE
                                    </span>
                                    <span style={{ fontSize: '13px', lineHeight: '19px' }}>{t(v.pod?.notes)}</span>
                                    <span style={{ fontSize: '12px', color: 'var(--content-secondary-enable)' }}>
                                      Spotify · Apple Podcasts · app Le Temps
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </>
                        ) : null}
                      </>
                    ) : null}
                  </div>
                </section>
              </>
            ) : null}
          </div>
        </div>
        <aside
          aria-label="Réglages de la section"
          style={{
            width: '230px',
            flex: 'none',
            padding: '120px 18px 20px 8px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            fontFamily: 'var(--font-sans)',
          }}
        >
          <span
            style={{ fontSize: '12px', lineHeight: '16px', fontWeight: '600', color: 'var(--content-base-enable)' }}
          >
            Approche de l’étape 3
          </span>
          <div role="radiogroup" aria-label="Approche" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {(v.aps || []).map((a42, i42) => (
              <Fragment key={i42}>
                <button role="radio" aria-checked={a42?.on} onClick={a42?.go} style={css(a42?.style)}>
                  <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>{t(a42?.label)}</span>
                  <span style={{ fontSize: '12px', lineHeight: '16px', opacity: '.8' }}>{t(a42?.desc)}</span>
                </button>
              </Fragment>
            ))}
          </div>
          <button
            onClick={v.resetAll}
            style={{
              marginTop: '6px',
              alignSelf: 'flex-start',
              height: '32px',
              padding: '0 12px',
              border: '0',
              borderRadius: '9999px',
              background: 'transparent',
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
      </div>
    </>
  );
}
