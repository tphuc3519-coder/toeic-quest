import React, { useState } from 'react';
import { Camera, Contrast, Maximize2, X } from 'lucide-react';
import { PhotoSceneSpec } from '../../types';

interface PhotoSceneIllustrationProps {
  scene: PhotoSceneSpec;
}

const SCENE_IMAGE_MAP: Record<string, string> = {
  'office-meeting': 'images/toeic/office-meeting.jpg',
  'airport-terminal': 'images/toeic/airport-terminal.jpg',
  'desk-laptop': 'images/toeic/desk-laptop.jpg',
  'warehouse-workers': 'images/toeic/warehouse-workers.jpg',
  'cafe-dining': 'images/toeic/cafe-dining.jpg',
  'hotel-lobby': 'images/toeic/hotel-lobby.jpg',
  'train-station': 'images/toeic/train-station.jpg',
  'retail-store': 'images/toeic/retail-store.jpg',
};

/**
 * Realistic photograph viewer for TOEIC Listening Part 1.
 * Includes optional ETS exam-booklet monochrome toggle and full-size zoom preview.
 */
export const PhotoSceneIllustration: React.FC<PhotoSceneIllustrationProps> = ({ scene }) => {
  const [etsGrayscale, setEtsGrayscale] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [imgError, setImgError] = useState(false);

  const relativePath = scene.imageUrl ?? SCENE_IMAGE_MAP[scene.sceneType];
  const resolvedSrc = relativePath
    ? `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`
    : null;

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm dark:border-slate-800">
        <div className="group relative aspect-[16/9] w-full max-h-80 overflow-hidden bg-slate-900">
          {resolvedSrc && !imgError ? (
            <img
              src={resolvedSrc}
              alt={scene.title}
              loading="eager"
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover transition duration-300 ${
                etsGrayscale ? 'grayscale contrast-115' : ''
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-slate-400">
              <Camera className="h-8 w-8 text-slate-500" />
              <p className="text-sm font-semibold text-slate-200">{scene.title}</p>
              <p className="max-w-md text-xs text-slate-400">{scene.caption}</p>
            </div>
          )}

          {/* Top-right Quick Controls: ETS Monochrome & Zoom */}
          {resolvedSrc && !imgError && (
            <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setEtsGrayscale((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md transition ${
                  etsGrayscale
                    ? 'bg-white/90 text-slate-900 shadow'
                    : 'bg-slate-950/65 text-white hover:bg-slate-950/85'
                }`}
                title="Chuyển đổi ảnh màu / ảnh trắng đen giống đề thi giấy ETS"
              >
                <Contrast className="h-3 w-3" />
                {etsGrayscale ? 'Đề giấy ETS' : 'Ảnh màu'}
              </button>
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950/65 text-white backdrop-blur-md transition hover:bg-slate-950/85"
                title="Phóng to ảnh"
                aria-label="Phóng to ảnh"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 bg-slate-900/95 px-4 py-2 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-100">
            <Camera className="h-3.5 w-3.5 text-sky-400" />
            {scene.title}
          </span>
          <span className="font-mono text-[11px] text-slate-400">TOEIC Part 1 Photograph</span>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {zoomed && resolvedSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={() => setZoomed(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/80 text-white transition hover:bg-slate-800"
              aria-label="Đóng ảnh phóng to"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={resolvedSrc}
              alt={scene.title}
              className={`max-h-[82vh] w-auto object-contain ${
                etsGrayscale ? 'grayscale contrast-115' : ''
              }`}
            />
            <div className="flex items-center justify-between border-t border-slate-800 px-4 py-2.5 text-xs text-slate-300">
              <span className="font-semibold text-white">{scene.title}</span>
              <button
                type="button"
                onClick={() => setEtsGrayscale((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
              >
                <Contrast className="h-3 w-3" />
                {etsGrayscale ? 'Xem ảnh màu' : 'Chế độ trắng đen ETS'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
