/** YouTube video id from a watch, short, embed or youtu.be link; '' otherwise. */
export const youtubeId = (url = '') => {
  const m = String(url).match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i);
  return m ? m[1] : '';
};
