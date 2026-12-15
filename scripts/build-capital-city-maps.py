"""Draw separate classroom maps from Natural Earth, GeoNames and OurAirports."""

import argparse
from collections import defaultdict
import csv
from dataclasses import dataclass
import json
from math import cos, hypot, radians
from pathlib import Path
import re
import unicodedata
from urllib.request import urlretrieve

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'src/math/media/spatial/capital-cities'
PIXELS = 1080, 720
EARTH = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_'
SOURCES = {
    'liste': 'https://raw.githubusercontent.com/mledoze/countries/master/countries.json',
    'capitales': EARTH + 'populated_places.geojson',
    'land': EARTH + 'land.geojson',
    'urban': EARTH + 'urban_areas.geojson',
    'roads': EARTH + 'roads.geojson',
    'rail': EARTH + 'railroads.geojson',
    'borders': EARTH + 'admin_0_boundary_lines_land.geojson',
    'water': EARTH + 'lakes.geojson',
    'rivers': EARTH + 'rivers_lake_centerlines.geojson',
    'geonames': 'https://raw.githubusercontent.com/lutangar/cities.json/master/cities.json',
    'airports': 'https://raw.githubusercontent.com/davidmegginson/ourairports-data/main/airports.csv',
    'runways': 'https://raw.githubusercontent.com/davidmegginson/ourairports-data/main/runways.csv',
}

# Government seats in states with distinct constitutional or royal capitals.
OTHER_SEATS = {'BO': ['La Paz'], 'LK': ['Sri Jayawardenepura Kotte'], 'SZ': ['Mbabane']}
CAPITAL_NAMES = {
    'KZ': {'Astana': 'Astana'},
    'KI': {'South Tarawa': 'Tarawa-Sud'},
    'LK': {'Sri Jayawardenepura Kotte': 'Sri Jayawardenepura Kotte'},
    'MN': {'Ulan Bator': 'Oulan-Bator'},
    'SM': {'City of San Marino': 'Saint-Marin'},
    'US': {'Washington DC': 'Washington'},
    'VA': {'Vatican City': 'Cité du Vatican'},
}
EXTRA_CAPITALS = {
    ('PW', 'Ngerulmud'): (134.6242, 7.5004),
}
# Representative landmarks that complement the city and airport gazetteers.
LANDMARKS = {
    'BT': [('Tashichho Dzong', 89.6348, 27.4893), ('Bouddha Dordenma', 89.6452, 27.4421)],
    'CG': [('Basilique Sainte-Anne', 15.2771, -4.2696)],
    'FR': [('Tour Eiffel', 2.2945, 48.8584), ('Musée du Louvre', 2.3376, 48.8606),
           ('Gare du Nord', 2.3553, 48.8809), ('Cathédrale Notre-Dame', 2.3499, 48.8530)],
    'GB': [('Palais de Westminster', -0.1248, 51.4995), ('Tour de Londres', -0.0760, 51.5081),
           ('Parc de Greenwich', 0.0006, 51.4773), ('Gare de Paddington', -0.1756, 51.5158)],
    'JP': [('Gare de Tokyo', 139.7671, 35.6812), ('Tour de Tokyo', 139.7454, 35.6586),
           ('Parc de Ueno', 139.7741, 35.7144), ('Aéroport de Haneda', 139.7811, 35.5494)],
    'KZ': [('Tour Bayterek', 71.4305, 51.1284), ('Khan Shatyr', 71.4038, 51.1322),
           ('Palais de la paix', 71.4633, 51.1239)],
    'LK': [('Parlement', 79.9190, 6.8862)],
    'MG': [('Palais de la Reine', 47.5322, -18.9236), ('Lac Anosy', 47.5187, -18.9141),
           ('Parc de Tsimbazaza', 47.5267, -18.9321)],
    'NG': [('Aso Rock', 7.5366, 9.1013), ('Mosquée nationale', 7.4897, 9.0622),
           ('Stade national', 7.4537, 9.0374)],
    'TD': [('Aéroport de N’Djaména', 15.0340, 12.1337), ('Stade Idriss-Mahamat-Ouya', 15.0694, 12.1070)],
    'VA': [('Basilique Saint-Pierre', 12.4539, 41.9022), ('Musées du Vatican', 12.4536, 41.9065),
           ('Place Saint-Pierre', 12.4571, 41.9022), ('Héliport du Vatican', 12.4461, 41.9019)],
}


@dataclass(frozen=True)
class Place:
    name: str
    x: float
    y: float


@dataclass(frozen=True)
class Frame:
    center: Place
    width: float

    @property
    def dx(self):
        return self.width / (2 * 111.32 * cos(radians(self.center.y)))

    @property
    def dy(self):
        return self.width / (3 * 111.32)

    @property
    def bounds(self):
        return (self.center.x - self.dx, self.center.y - self.dy,
                self.center.x + self.dx, self.center.y + self.dy)

    def relative(self, x, y):
        return (.5 + (x - self.center.x) / (2 * self.dx), .5 - (y - self.center.y) / (2 * self.dy))

    def pixel(self, point):
        x, y = self.relative(*point[:2])
        return round(x * PIXELS[0]), round(y * PIXELS[1])


def normalized(name):
    ascii_name = unicodedata.normalize('NFKD', name).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]', '', ascii_name)


def download(cache, name):
    path = cache / f'source-{name}.txt'
    if not path.exists():
        temporary = path.with_suffix('.download')
        urlretrieve(SOURCES[name], temporary)
        temporary.rename(path)
    return path


def read_data(cache, name):
    return json.loads(download(cache, name).read_text(encoding='utf-8'))


def gazetteers(cache):
    natural = defaultdict(dict)
    nearby = defaultdict(list)
    features = read_data(cache, 'capitales')['features']
    features.sort(key=lambda entry: entry['properties']['POP_MAX'], reverse=True)
    for feature in features:
        info = feature['properties']
        code = info['ISO_A2'] if info['ADM0_A3'] != 'KOS' else 'XK'
        x, y = feature['geometry']['coordinates']
        name = info['NAME_FR'] or info['NAME']
        place = Place(name, x, y)
        nearby[code].append(place)
        for alias in (info['NAME'], info['NAME_EN'], name, info['NAMEASCII']):
            if alias:
                natural[code].setdefault(normalized(alias), (place, info['POP_MAX']))

    geonames = defaultdict(dict)
    for city in read_data(cache, 'geonames'):
        code = city['country']
        place = Place(city['name'], float(city['lng']), float(city['lat']))
        geonames[code].setdefault(normalized(place.name), place)

    airports = defaultdict(list)
    with download(cache, 'airports').open(encoding='utf-8', newline='') as handle:
        for airport in csv.DictReader(handle):
            if airport['type'] not in ('large_airport', 'medium_airport', 'small_airport') or not airport['municipality']:
                continue
            name = f"Aéroport de {airport['municipality']}"
            airports[airport['iso_country']].append(Place(name, float(airport['longitude_deg']), float(airport['latitude_deg'])))
    return natural, nearby, geonames, airports


def capital_location(code, name, natural, geonames):
    key = normalized('San Marino' if code == 'SM' else name)
    label = CAPITAL_NAMES.get(code, {}).get(name)
    if (code, name) in EXTRA_CAPITALS:
        return Place(name, *EXTRA_CAPITALS[code, name]), 0
    if key in natural[code]:
        place, population = natural[code][key]
        return Place(label or place.name, place.x, place.y), population
    if key in geonames[code]:
        place = geonames[code][key]
        return Place(label or place.name, place.x, place.y), 0
    raise ValueError(f'{code}: coordonnées introuvables pour {name}')


def local_places(frame, candidates):
    points = [{'name': frame.center.name, 'x': .5, 'y': .5}]
    names = {normalized(frame.center.name)}
    for place in candidates:
        x, y = frame.relative(place.x, place.y)
        if not (.06 < x < .94 and .08 < y < .92) or normalized(place.name) in names:
            continue
        if any(hypot(x - p['x'], y - p['y']) < .065 for p in points):
            continue
        points.append({'name': place.name, 'x': round(x, 6), 'y': round(y, 6)})
        names.add(normalized(place.name))
        if len(points) == 7:
            break
    return points


def city_plans(cache):
    countries = [country for country in read_data(cache, 'liste') if country['unMember'] or country['cca2'] in ('VA', 'PS', 'TW', 'XK')]
    natural, nearby, geonames, airports = gazetteers(cache)
    plans = []
    missing = []
    for country in countries:
        code = country['cca2']
        name_fr = country['translations']['fra']['common']
        for city in [*country['capital'], *OTHER_SEATS.get(code, [])]:
            try:
                center, population = capital_location(code, city, natural, geonames)
            except ValueError as error:
                missing.append(str(error))
                continue
            landmarks = [Place(*p) for p in LANDMARKS.get(code, [])]
            arc_distance = lambda place: hypot((place.x - center.x) * cos(radians(center.y)), place.y - center.y)
            candidates = [*landmarks, *sorted(nearby[code], key=arc_distance),
                          *sorted(airports[code], key=arc_distance), *sorted(geonames[code].values(), key=arc_distance)]
            initial = 1.5 if code == 'VA' else 28 if city == 'Sri Jayawardenepura Kotte' else 18 if population >= 500_000 else 11
            frame = Frame(center, initial)
            places = local_places(frame, candidates)
            for multiplier in (1.45, 2, 2.8, 3.6, 5):
                if len(places) >= 3 or len(places) >= 2 and multiplier > 2:
                    break
                larger = Frame(center, initial * multiplier)
                landmarks = local_places(larger, candidates)
                if len(landmarks) > len(places):
                    frame, places = larger, landmarks
            if len(places) < 2:
                missing.append(f'{code}: un seul repère pour {city}')
                continue
            plans.append(({'id': f'capitale-{code.lower()}-{normalized(city)}', 'label': center.name,
                           'country': name_fr, 'places': places}, frame))
    if missing:
        raise ValueError('\n'.join(missing))
    return sorted(plans, key=lambda plan: normalized(plan[0]['label']))


def shapes(cache, key, polygon):
    if key == 'runways':
        with download(cache, key).open(encoding='utf-8', newline='') as handle:
            for runway in csv.DictReader(handle):
                names = ('le_longitude_deg', 'le_latitude_deg', 'he_longitude_deg', 'he_latitude_deg')
                if runway['closed'] == '1' or not all(runway[name] for name in names):
                    continue
                x1, y1, x2, y2 = (float(runway[name]) for name in names)
                yield (min(x1, x2), min(y1, y2), max(x1, x2), max(y1, y2)), [(x1, y1), (x2, y2)]
        return
    for feature in read_data(cache, key)['features']:
        geometry = feature['geometry']
        if not geometry:
            continue
        coordinates = geometry['coordinates']
        parts = coordinates if geometry['type'].startswith('Multi') else [coordinates]
        for part in parts:
            points = part[0] if polygon else part
            if not points:
                continue
            xs, ys = zip(*(point[:2] for point in points))
            yield (min(xs), min(ys), max(xs), max(ys)), part


def render(frame, layers):
    image = Image.new('L', PIXELS, 185)
    draw = ImageDraw.Draw(image)
    west, south, east, north = frame.bounds
    for color, stroke, polygons, entries in layers:
        for (xmin, ymin, xmax, ymax), part in entries:
            if xmax < west or xmin > east or ymax < south or ymin > north:
                continue
            if polygons:
                draw.polygon([frame.pixel(point) for point in part[0]], fill=color)
            else:
                points = [frame.pixel(point) for point in part]
                draw.line(points, fill=color, width=stroke, joint='curve')
    return image


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache', type=Path, default=ROOT / 'node_modules/.codex-worktrees/capital-map-sources')
    parser.add_argument('--check', action='store_true', help='Check capital names and landmarks before drawing.')
    args = parser.parse_args()
    args.cache.mkdir(parents=True, exist_ok=True)
    plans = city_plans(args.cache)
    for plan, frame in plans:
        if len(plan['places']) < 3:
            print(f"{plan['label']}: {len(plan['places'])} repère(s) sur {frame.width:g} km")
    print(f'{len(plans)} plans de capitales.')
    if args.check:
        return

    layer_specs = [
        ('land', 250, 0, True), ('urban', 224, 0, True), ('water', 185, 0, True),
        ('rivers', 185, 5, False), ('borders', 165, 3, False), ('rail', 151, 3, False),
        ('roads', 113, 5, False), ('roads', 255, 2, False), ('runways', 156, 4, False),
    ]
    geometry = {key: list(shapes(args.cache, key, polygon)) for key, polygon in {(key, polygon) for key, _, _, polygon in layer_specs}}
    layers = [(color, stroke, polygon, geometry[key]) for key, color, stroke, polygon in layer_specs]
    ASSETS.mkdir(parents=True, exist_ok=True)
    for plan, frame in plans:
        render(frame, layers).save(ASSETS / f"{plan['id']}-simplified.webp", lossless=True, method=4)
    (ASSETS / 'plans.json').write_text(json.dumps([plan for plan, _ in plans], ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
