
import AOS from 'aos'
import 'aos/dist/aos.css'

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.hook('app:mounted', () => {
        AOS.init({
            duration: 550,
            once: true,
            offset: 80,
            easing: 'ease-out',
        })

        AOS.refreshHard()
    })

    nuxtApp.hook('page:finish', () => {
        requestAnimationFrame(() => {
            AOS.refreshHard()
        })
    })
})
