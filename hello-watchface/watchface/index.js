import { getText } from '@zos/i18n'
import { launchApp } from '@zos/router'
import { Battery, Time } from '@zos/sensor'
import { align, createWidget, prop, show_level, widget } from '@zos/ui'
import { addTap } from '../lib/tap'
import * as Styles from 'zosLoader:./index.[pf].layout.js'

const FOLDERS_APP_ID = 23481
const COLOR_DATE = 0xffffff
const COLOR_BATTERY = 0x8a8a8a

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `digits/${n}.png`)
const COLON = 'digits/colon.png'

const twoDigits = (n) => String(n).padStart(2, '0')

WatchFace({
  build() {
    const time = new Time()
    const battery = new Battery()

    // Drawn by the system, so it stays correct in always-on mode too
    createWidget(widget.IMG_TIME, {
      ...Styles.TIME,
      hour_zero: 1,
      hour_array: DIGITS,
      hour_space: 0,
      hour_unit_sc: COLON,
      hour_unit_tc: COLON,
      hour_unit_en: COLON,
      minute_zero: 1,
      minute_array: DIGITS,
      minute_space: 0,
      minute_follow: 0,
      show_level: show_level.ONLY_NORMAL | show_level.ONAL_AOD, // SDK spelling
    })

    const centered = {
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      show_level: show_level.ONLY_NORMAL,
    }
    const dateText = createWidget(widget.TEXT, {
      ...Styles.DATE,
      ...centered,
      color: COLOR_DATE,
      text: '',
    })
    const batteryText = createWidget(widget.TEXT, {
      ...Styles.BATTERY,
      ...centered,
      color: COLOR_BATTERY,
      text: '',
    })

    const foldersIcon = createWidget(widget.IMG, {
      ...Styles.FOLDERS_ICON,
      src: 'folders.png',
      show_level: show_level.ONLY_NORMAL,
    })
    addTap(foldersIcon, () => {
      try {
        launchApp({ appId: FOLDERS_APP_ID, url: 'page/index' })
      } catch (e) {
        console.log(`Cannot open Folders: ${e}`)
      }
    })

    const refresh = () => {
      const day = getText(`day_${time.getDay()}`)
      const date = `${day} ${twoDigits(time.getDate())}/${twoDigits(time.getMonth())}`
      dateText.setProperty(prop.MORE, { text: date })
      batteryText.setProperty(prop.MORE, { text: `${battery.getCurrent()}%` })
    }

    refresh()
    time.onPerDay(refresh)
    this.battery = battery
    this.refresh = refresh
    battery.onChange(refresh)
    createWidget(widget.WIDGET_DELEGATE, { resume_call: refresh })
  },

  onDestroy() {
    if (this.battery) this.battery.offChange(this.refresh)
  },
})
