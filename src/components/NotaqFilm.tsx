import { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Maximize2, Pause, Play, VolumeX, X } from 'lucide-react';
import { films } from '../data/films';
import { useLanguage } from '../hooks/useLanguage';
import './NotaqFilm.css';

type FilmProps = { id: keyof typeof films };

export default function NotaqFilm({ id }: FilmProps) {
  const { key } = useLocation();
  return <FilmPreview key={`${key}-${id}`} id={id} />;
}

function FilmPreview({ id }: FilmProps) {
  const { lang } = useLanguage();
  const ar = lang === 'ar';
  const film = films[id];
  const { title, description } = film[lang];
  const silent = 'silent' in film ? film.silent : undefined;
  const dialog = useRef<HTMLDialogElement>(null);
  const posterButton = useRef<HTMLButtonElement>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const progress = useRef<HTMLProgressElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [autoAllowed, setAutoAllowed] = useState(false);
  const [requested, setRequested] = useState(false);
  const [source, setSource] = useState<string | null>(null);
  const label = useId();
  const poster = `/notaq-films/${film.file}.webp`;
  const enabled = autoAllowed || requested;
  const showPreview = visible && enabled && !source;
  const playing = enabled && !paused;

  useEffect(() => {
    const target = posterButton.current;
    if (!target) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const preferences = () => {
      setAutoAllowed(!motion.matches && !connection?.saveData);
      setRequested(false);
    };
    let onScreen = false;
    const update = () => {
      setVisible(onScreen && !document.hidden && !document.querySelector('.notaq-film dialog[open]'));
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    preferences();
    observer.observe(target);
    motion.addEventListener('change', preferences);
    connection?.addEventListener('change', preferences);
    document.addEventListener('visibilitychange', update);
    document.addEventListener('toggle', update, true);
    document.addEventListener('close', update, true);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', preferences);
      connection?.removeEventListener('change', preferences);
      document.removeEventListener('visibilitychange', update);
      document.removeEventListener('toggle', update, true);
      document.removeEventListener('close', update, true);
    };
  }, []);

  useEffect(() => {
    const video = preview.current;
    if (!showPreview && progress.current) progress.current.value = 0;
    if (!video || !showPreview || paused) return;
    video.muted = true;
    void video.play().catch((error) => {
      if (error.name !== 'AbortError') setPaused(true);
    });
    return () => video.pause();
  }, [showPreview, paused]);

  function play() {
    dialog.current?.showModal();
    setSource(film.file);
  }

  return (
    <section className="notaq-film" data-film={id} data-ratio={film.ratio} dir={ar ? 'rtl' : 'ltr'}>
      <div className="notaq-film__preview">
        <button
          ref={posterButton}
          type="button"
          className="notaq-film__poster"
          aria-label={ar ? `تشغيل فيديو ${title}` : `Play video ${title}`}
          aria-haspopup="dialog"
          onClick={play}
        >
          {showPreview ? (
            <video
              ref={preview}
              aria-hidden="true"
              src={`/notaq-films/${film.file}-inline.mp4`}
              poster={poster}
              muted
              playsInline
              loop
              preload="none"
              onTimeUpdate={({ currentTarget }) => {
                if (progress.current && currentTarget.duration) {
                  progress.current.value = currentTarget.currentTime / currentTarget.duration;
                }
              }}
            />
          ) : <img src={poster} loading="lazy" decoding="async" alt="" />}
        </button>
        <div className="notaq-film__text">
          <div className="notaq-film__meta">
            <VolumeX size={16} aria-hidden="true" />
            {ar ? 'معاينة صامتة' : 'Muted preview'}
            <bdi dir="ltr">{film.duration}</bdi>
          </div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="notaq-film__actions">
          <div className="notaq-film__timeline" dir="ltr">
            <button
              type="button"
              className="notaq-film__toggle"
              aria-label={playing ? (ar ? 'إيقاف المعاينة مؤقتًا' : 'Pause preview') : (ar ? 'تشغيل المعاينة' : 'Play preview')}
              onClick={() => {
                setRequested(true);
                setPaused(playing);
              }}
            >
              {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            </button>
            <progress ref={progress} value={0} max={1} aria-label={ar ? 'تقدّم المعاينة' : 'Preview progress'} />
          </div>
          <button type="button" className="notaq-film__play" aria-haspopup="dialog" onClick={play}>
            <Maximize2 size={16} aria-hidden="true" />
            {ar ? 'تكبير الفيديو' : 'Expand video'}
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={label}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setSource(null)}
      >
        <div className="notaq-film__player">
          <div className="notaq-film__bar">
            <strong id={label}>{title}</strong>
            <button type="button" aria-label={ar ? 'إغلاق الفيديو' : 'Close video'} onClick={() => dialog.current?.close()}>
              <X size={23} aria-hidden="true" />
            </button>
          </div>
          {source && (
            <video
              key={source}
              aria-label={title}
              src={`/notaq-films/${source}.mp4`}
              poster={poster}
              controls
              loop
              playsInline
              autoPlay
            />
          )}
          {silent && (
            <div className="notaq-film__versions" role="group" aria-label={ar ? 'نسخة الفيديو' : 'Video version'}>
              <button type="button" aria-pressed={source === film.file} onClick={() => setSource(film.file)}>
                {ar ? 'بتعليق صوتي' : 'With narration'}
              </button>
              <button type="button" aria-pressed={source === silent} onClick={() => setSource(silent)}>
                {ar ? 'بدون تعليق صوتي' : 'Without narration'}
              </button>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
