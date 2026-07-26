from selenium import webdriver
from selenium.webdriver.firefox.options import Options
import time, os

os.makedirs('/home/j_craxker/GitHub/portfolio-jack/screenshots', exist_ok=True)

options = Options()
options.add_argument('--width=1440')
options.add_argument('--height=900')
options.headless = True

driver = webdriver.Firefox(options=options)
screenshots = '/home/j_craxker/GitHub/portfolio-jack/screenshots'

try:
    # === DESKTOP 1440x900 ===
    driver.get('http://localhost:4173')
    time.sleep(5)
    driver.execute_script("window.scrollTo(0, 0)")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/01-hero-desktop.png')

    driver.execute_script("document.getElementById('terminal')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/02-terminal-desktop.png')

    driver.execute_script("document.getElementById('projects-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/03-projects-desktop.png')

    driver.execute_script("document.getElementById('skills-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/04-skills-desktop.png')

    driver.execute_script("document.getElementById('experience-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/05-experience-desktop.png')

    driver.execute_script("document.getElementById('contact-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/06-contact-desktop.png')

    # === TABLET 768x1024 ===
    driver.set_window_size(768, 1024)
    driver.get('http://localhost:4173')
    time.sleep(5)
    driver.execute_script("window.scrollTo(0, 0)")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/07-hero-tablet.png')

    driver.execute_script("document.getElementById('terminal')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/08-terminal-tablet.png')

    driver.execute_script("document.getElementById('projects-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/09-projects-tablet.png')

    driver.execute_script("document.getElementById('skills-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/10-skills-tablet.png')

    driver.execute_script("document.getElementById('experience-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/11-experience-tablet.png')

    driver.execute_script("document.getElementById('contact-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/12-contact-tablet.png')

    # === MOBILE 390x844 (iPhone 14) ===
    driver.set_window_size(390, 844)
    driver.get('http://localhost:4173')
    time.sleep(5)
    driver.execute_script("window.scrollTo(0, 0)")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/13-hero-mobile.png')

    driver.execute_script("document.getElementById('terminal')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/14-terminal-mobile.png')

    driver.execute_script("document.getElementById('projects-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/15-projects-mobile.png')

    driver.execute_script("document.getElementById('skills-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/16-skills-mobile.png')

    driver.execute_script("document.getElementById('experience-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/17-experience-mobile.png')

    driver.execute_script("document.getElementById('contact-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/18-contact-mobile.png')

    # === SMALL MOBILE 320x568 (iPhone SE) ===
    driver.set_window_size(320, 568)
    driver.get('http://localhost:4173')
    time.sleep(5)
    driver.execute_script("window.scrollTo(0, 0)")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/19-hero-small-mobile.png')

    driver.execute_script("document.getElementById('contact-section')?.scrollIntoView({behavior:'instant'})")
    time.sleep(0.5)
    driver.save_screenshot(f'{screenshots}/20-contact-small-mobile.png')

    print("All screenshots done!")
finally:
    driver.quit()
