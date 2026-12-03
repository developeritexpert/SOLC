
import AOS from 'aos'
import 'aos/dist/aos.css'

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.hook('app:mounted', () => {
        AOS.init({
            duration: 2000,
            once: false,
            offset: 100,
            easing: 'ease-in-out',
        })

        AOS.refreshHard()
    })

    nuxtApp.hook('page:finish', () => {
        requestAnimationFrame(() => {
            AOS.refreshHard()
        })
    })
})
