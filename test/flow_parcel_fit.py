from playwright.sync_api import expect

def run(p,narrow,snap,out):
    q=p.locator
    def shot(n):
        p.evaluate("scrollTo(0,0)")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        snap("step"+str(n))
    expect(q("header strong")).to_have_text("Parcel Fit")
    expect(q('#forecast')).to_have_text('23.0 min')
    shot(1)
    q('#merge').click()
    expect(q('#stats')).to_contain_text('8 batches')
    shot(2)
    q('#items').fill('35')
    shot(3)
    q('#peer').fill('[]')
    expect(q('#forecast')).to_have_text('Paste a six-number packet.')
