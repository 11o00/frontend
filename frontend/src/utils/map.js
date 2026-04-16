import mapConfig from '../config/map'

class MapUtils {
  constructor() {
    this.map = null
    this.markers = []
    this.amapKey = mapConfig.amapKey
  }

  initMap(containerId, options = {}) {
    return new Promise((resolve, reject) => {
      if (typeof AMap === 'undefined') {
        this.loadAMap().then(() => {
          this._createMap(containerId, options, resolve, reject)
        }).catch(reject)
      } else {
        this._createMap(containerId, options, resolve, reject)
      }
    })
  }

  loadAMap() {
    return new Promise((resolve, reject) => {
      if (typeof AMap !== 'undefined') {
        resolve()
        return
      }

      const script = document.createElement('script')
      script.type = 'text/javascript'
      script.src = `https://webapi.amap.com/maps?v=2.0&key=${this.amapKey}`
      script.onload = resolve
      script.onerror = reject
      document.head.appendChild(script)
    })
  }

  _createMap(containerId, options, resolve, reject) {
    try {
      this.map = new AMap.Map(containerId, {
        zoom: 14,
        center: [116.397428, 39.90923],
        ...options
      })
      resolve(this.map)
    } catch (error) {
      reject(error)
    }
  }

  addMarkers(markersData) {
    this.clearMarkers()

    const markers = markersData.map(item => {
      const marker = new AMap.Marker({
        position: [item.longitude, item.latitude],
        title: item.name,
        content: this._createMarkerContent(item)
      })

      marker.on('click', () => {
        this._onMarkerClick(item)
      })

      return marker
    })

    this.markers = markers
    this.map.add(markers)

    if (markers.length > 0) {
      this.map.setFitView()
    }
  }

  _createMarkerContent(item) {
    const isOpen = item.status === 'open'
    const color = isOpen ? '#52c41a' : '#ff4d4f'
    
    return `
      <div style="
        background: ${color};
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 12px;
        border: 2px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      ">
        ${isOpen ? '营业' : '休息'}
      </div>
    `
  }

  _onMarkerClick(item) {
    uni.$emit('markerClick', item)
  }

  clearMarkers() {
    if (this.markers.length > 0) {
      this.map.remove(this.markers)
      this.markers = []
    }
  }

  setCenter(lng, lat) {
    this.map.setCenter([lng, lat])
  }

  setZoom(zoom) {
    this.map.setZoom(zoom)
  }

  getCurrentLocation() {
    return new Promise((resolve, reject) => {
      uni.getLocation({
        type: 'gcj02',
        success: (res) => {
          resolve({
            latitude: res.latitude,
            longitude: res.longitude
          })
        },
        fail: (err) => {
          uni.showToast({
            title: '获取位置失败',
            icon: 'none'
          })
          reject(err)
        }
      })
    })
  }

  destroy() {
    if (this.map) {
      this.map.destroy()
      this.map = null
    }
    this.clearMarkers()
  }
}

export default new MapUtils()
