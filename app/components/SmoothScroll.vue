<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

interface Props {
    start?: boolean
}

const props = withDefaults(defineProps<Props>(), {
    start: true,
})

let lenis: Lenis | null = null

let updateTicker: ((time: number) => void) | null = null
let onRefresh: (() => void) | null = null

onMounted(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
        return
    }

    gsap.registerPlugin(ScrollTrigger)

    lenis = new Lenis({
        lerp: 0.18,
        smoothWheel: true,
        autoRaf: false,
        respectReducedMotion: true,
        syncTouch: false,
        wheelMultiplier: 1.15,
        touchMultiplier: 1.5,
        anchors: {
            duration: 0.8,
            easing: (t: number) =>
                Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        },
    })

    // Store Lenis instance globally
    window.__lenis = lenis

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    onRefresh = () => {
        lenis?.resize()
    }

    ScrollTrigger.addEventListener('refresh', onRefresh)

    // GSAP ticker drives Lenis
    updateTicker = (time: number) => {
        lenis?.raf(time * 1000)
    }

    gsap.ticker.add(updateTicker)

    // Initial start/stop state
    if (props.start) {
        lenis.start()
    } else {
        lenis.stop()
    }

    ScrollTrigger.refresh()
})

// Watch start prop changes
watch(
    () => props.start,
    (shouldStart) => {
        if (!lenis) return

        if (shouldStart) {
            lenis.start()
        } else {
            lenis.stop()
        }
    },
)

onUnmounted(() => {
    if (!lenis) return

    if (onRefresh) {
        ScrollTrigger.removeEventListener('refresh', onRefresh)
    }

    if (updateTicker) {
        gsap.ticker.remove(updateTicker)
    }

    lenis.off('scroll', ScrollTrigger.update)
    lenis.destroy()

    if (window.__lenis === lenis) {
        delete window.__lenis
    }

    lenis = null
    updateTicker = null
    onRefresh = null
})
</script>

<template>
  <span hidden aria-hidden="true" />
</template>
