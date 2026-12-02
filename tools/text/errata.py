"""Misprints in the 1900 edition. build.py corrects those in ERRATA in the app's
text; report.py lists both lists on the Corrections page."""

# (as printed, as the app shows it, note)
ERRATA = [
    ('FOR the purpose', 'For the purpose', 'The first word of the chapter is set in capitals.'),
    ('(_samvaksambodhi_)', '(_samyaksambodhi_)', ''),
    ('(_çûnjatâ_)', '(_çûnyatâ_)', ''),
    ('(_acûnyatâ_)', '(_açûnyatâ_)', 'Printed elsewhere as açûnyatâ.'),
    ('(_âkâsa_)', '(_âkâça_)', 'Printed elsewhere as âkâça.'),
    ('transscending', 'transcending', 'Printed "trans-/scending" across a line.'),
    ('Boddhisattva', 'Bodhisattva', 'Printed "Bod-/dhisattva" across a line.'),
    ('Prayekabuddhahood', 'Pratyekabuddhahood', ''),
    ('desstined', 'destined', 'Printed "des-/stined" across a line.'),
    ('excellant', 'excellent', ''),
    ('osciliate', 'oscillate', ''),
    ('transcient', 'transient', ''),
    ('Dhamrakâya', 'Dharmakâya', ''),
    ('(_darmacakrapravartana_)', '(_dharmacakrapravartana_)', ''),
    ('(_vijâkarana_)', '(_vyâkarana_)', ''),
    ('Bodhisattvas When', 'Bodhisattvas. When', 'A missing full stop.'),
]

# Kept as printed, though they look like slips. (as printed, note)
KEPT = [
    ('They have attended to the state of non-particularisation',
     'p. 94. Perhaps "attained", as in the next clause, but "attended" reads as English and may be Suzuki\'s word.'),
    ('Vaiçesika', 'p. 110–111. Printed "Vaiçeshika" on p. 53; both spellings are in use.'),
    ('owing the principle of their existence to the mind', 'p. 77. "owing" without "to".'),
]
