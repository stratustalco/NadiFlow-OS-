// The bundled SVG uses longitude / latitude. Mapbox static maps use Web Mercator.
const nationalBasemap = {
  src: 'india-map.svg',
  mapbox: false,
  project(lon, lat) {
    if (!this.mapbox) return [(lon - 48) * 960 / 69, (37.5 - lat) * 420 / 31.5];
    const world = 512 * 2 ** 3.05;
    const mercator = degrees => Math.asinh(Math.tan(degrees * Math.PI / 180));
    return [480 + (lon - 82.5) * world / 360,
      210 + (mercator(23) - mercator(lat)) * world / (2 * Math.PI)];
  },
  load(redraw) {
    if (location.protocol === 'file:') return;
    const image = new Image();
    image.onload = () => {
      this.src = image.src;
      this.mapbox = true;
      redraw();
    };
    image.src = 'api/basemap?kind=national';
  }
};
