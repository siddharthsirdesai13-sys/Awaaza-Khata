(function (root) {
  'use strict';

  var MAX_PHOTO_SIZE_PX = 240;
  var MAX_PHOTO_DATA_URL_BYTES = 260000;
  var DATA_URL_RE = /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i;

  function isValidPhotoDataUrl(value) {
    if (typeof value !== 'string') return false;
    var trimmed = value.trim();
    if (!trimmed || trimmed.length > MAX_PHOTO_DATA_URL_BYTES) return false;
    return DATA_URL_RE.test(trimmed);
  }

  function computeSquareCrop(width, height) {
    var w = Math.floor(Number(width) || 0);
    var h = Math.floor(Number(height) || 0);
    if (w <= 0 || h <= 0) {
      return { sx: 0, sy: 0, sSize: 0 };
    }
    var sSize = Math.min(w, h);
    var sx = Math.floor((w - sSize) / 2);
    var sy = Math.floor((h - sSize) / 2);
    return { sx: sx, sy: sy, sSize: sSize };
  }

  function captureSquareJpegFromSource(source, sourceWidth, sourceHeight, options) {
    if (!source || typeof document === 'undefined') return '';
    var crop = computeSquareCrop(sourceWidth, sourceHeight);
    if (crop.sSize <= 0) return '';

    var opts = options || {};
    var size = Number(opts.size) > 0 ? Math.floor(Number(opts.size)) : MAX_PHOTO_SIZE_PX;
    var quality = Number(opts.quality) > 0 && Number(opts.quality) <= 1 ? Number(opts.quality) : 0.78;

    var canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    ctx.save();
    if (opts.mirror) {
      ctx.translate(size, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(
      source,
      crop.sx,
      crop.sy,
      crop.sSize,
      crop.sSize,
      0,
      0,
      size,
      size
    );
    ctx.restore();

    var dataUrl = canvas.toDataURL('image/jpeg', quality);
    if (!isValidPhotoDataUrl(dataUrl) && quality > 0.55) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.55);
    }
    return isValidPhotoDataUrl(dataUrl) ? dataUrl : '';
  }

  function compressImageFile(file, options) {
    return new Promise(function (resolve, reject) {
      if (!file || typeof FileReader === 'undefined' || typeof Image === 'undefined') {
        reject(new Error('Unsupported environment'));
        return;
      }
      if (file.type && file.type.indexOf('image/') !== 0) {
        reject(new Error('Not an image file'));
        return;
      }

      var reader = new FileReader();
      reader.onerror = function () {
        reject(new Error('Failed to read image'));
      };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () {
          reject(new Error('Invalid image data'));
        };
        img.onload = function () {
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          var dataUrl = captureSquareJpegFromSource(img, w, h, options);
          if (!dataUrl) {
            reject(new Error('Could not process image'));
            return;
          }
          resolve(dataUrl);
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function stopStream(stream) {
    if (!stream || typeof stream.getTracks !== 'function') return;
    var tracks = stream.getTracks();
    for (var i = 0; i < tracks.length; i++) {
      try {
        tracks[i].stop();
      } catch (err) {
        // Ignore stop errors
      }
    }
  }

  var AwaazCameraPhoto = {
    MAX_PHOTO_SIZE_PX: MAX_PHOTO_SIZE_PX,
    MAX_PHOTO_DATA_URL_BYTES: MAX_PHOTO_DATA_URL_BYTES,
    isValidPhotoDataUrl: isValidPhotoDataUrl,
    computeSquareCrop: computeSquareCrop,
    captureSquareJpegFromSource: captureSquareJpegFromSource,
    compressImageFile: compressImageFile,
    stopStream: stopStream
  };

  root.AwaazCameraPhoto = AwaazCameraPhoto;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AwaazCameraPhoto;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
