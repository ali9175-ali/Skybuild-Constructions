import { DrawingItem } from '../types';

export const DETAIL_DESIGN_DRAWINGS: DrawingItem[] = [
  {
    id: 1,
    slug: 'setting-out-plan',
    sheetNo: 'SBC-DWG-01',
    title: 'Setting Out Plan',
    marathiHindiTitle: 'सेंटर लाइन / मार्किंग प्लॅन (Layout Marking)',
    category: 'Site & Spatial',
    scale: '1:50 / 1:100',
    purpose: 'Marks the exact grid lines, centerlines of columns, and excavation trench boundaries on site with benchmark offsets.',
    description: 'The foundation of accurate site execution. Provides precise coordinates, diagonal checks (3-4-5 rule), offset peg locations, and boundary clearances to guarantee the structure is placed perfectly according to municipal setbacks.',
    isCodeRef: 'IS 962:1989 & IS 1200 (Method of Measurement of Building Works)',
    deliverables: [
      'Column Centerline Grid with Alpha-Numeric Coordinates (A,B,C... & 1,2,3...)',
      'Excavation Trench Widths, Depths, and Offset Distances',
      'Benchmark (TBM) Reference Level with Road Elevation (+/- 0.00)',
      'Diagonal Cross-Check Measurements for 90° Right Angle (Gunia)',
      'Boundary Line Clearance & Setback Verification'
    ],
    keyParameters: [
      { label: 'Grid Coordinate System', value: 'X-Axis: 1 to 5 | Y-Axis: A to D' },
      { label: 'Diagonal Check Tolerance', value: '± 2 mm maximum deviation' },
      { label: 'Bench Mark Reference', value: 'Road Center Line (+0.00 m)' },
      { label: 'Excavation Offset', value: '150mm - 200mm working clearance' }
    ],
    checklist: [
      'Verify permanent boundary pillars before marking',
      'Establish two permanent reference pegs outside the excavation zone',
      'Perform diagonal 3-4-5 triangle checks on all corner grids',
      'Mark column centerlines with nylon thread and lime powder'
    ],
    svgType: 'setting-out'
  },
  {
    id: 2,
    slug: 'floor-plans',
    sheetNo: 'SBC-DWG-02',
    title: 'Floor Plans',
    marathiHindiTitle: 'तळमजला व वरच्या मजल्यांचे नकाशे (Ground & Upper Floors)',
    category: 'Architectural',
    scale: '1:50',
    purpose: 'Defines room dimensions, wall thicknesses, spatial zoning, circulation paths, and internal flow for all levels.',
    description: 'Detailed architectural floor plans illustrating room sizes (Living, Kitchen, Master Bedroom, Balcony, Utility), clear carpet areas, built-up areas, door/window positions, and Vastu directional orientations.',
    isCodeRef: 'NBC 2016 (National Building Code of India) Part 3 & Solapur DCR',
    deliverables: [
      'Ground Floor, First Floor, and Typical Upper Floor Plans',
      'Comprehensive Dimension Strings (Internal room dimensions & Wall thicknesses)',
      'Room Tags with Clear Carpet Area (Sq. Ft. / Sq. M.)',
      'Level Indications (Plinth Level +450mm, Floor Finish Level +600mm)',
      'Vastu Directional Compass (North / Ishanya / Agneya / Nairutya / Vayavya)'
    ],
    keyParameters: [
      { label: 'External Wall Thickness', value: '230 mm (9 inch) AAC / Red Clay Brick' },
      { label: 'Internal Wall Thickness', value: '115 mm (4.5 inch) Partition' },
      { label: 'Ceiling Clear Height', value: '3050 mm (10\' - 0") Floor to Slab' },
      { label: 'Carpet Area Efficiency', value: '> 82% of Built-up Area' }
    ],
    checklist: [
      'Check adequate cross ventilation for all habitable rooms',
      'Confirm minimum room size compliance per Municipal Bye-laws',
      'Verify Vastu placement of Kitchen (SE/Agneya) and Master Bed (SW/Nairutya)',
      'Ensure clear door swing clearances without spatial obstruction'
    ],
    svgType: 'floor-plans'
  },
  {
    id: 3,
    slug: 'site-plan',
    sheetNo: 'SBC-DWG-03',
    title: 'Site Plan',
    marathiHindiTitle: 'जागेचा नकाशा व सीमांकन (Plot Boundaries & Setbacks)',
    category: 'Site & Spatial',
    scale: '1:100 / 1:200',
    purpose: 'Shows the overall plot boundary, building footprint, road width, access gates, and municipal statutory setbacks.',
    description: 'Crucial for Municipal Corporation sanctions (SMC) and physical site orientation. Illustrates front, rear, and side margin setbacks, storm water drainage slopes, rainwater harvesting recharge pit, and vehicular parking spaces.',
    isCodeRef: 'Unified Development Control and Promotion Regulations (UDCPR) Maharashtra',
    deliverables: [
      'True North Direction & Solar Orientation Path',
      'Plot Boundary Dimensions & Survey/Plot No. Verification (e.g. Plot No. 67/A)',
      'Front, Rear & Side Setback Margins per Building Height',
      'Road Width & Right of Way (ROW) Alignment',
      'Water Supply Inflow, Borewell, Septic Tank & Sump Locations'
    ],
    keyParameters: [
      { label: 'Front Road Width', value: '9.0 m to 12.0 m Road' },
      { label: 'Front Setback', value: '3.00 m (10\' - 0")' },
      { label: 'Side & Rear Setback', value: '1.50 m to 2.00 m (5\' - 0" to 6\' - 6")' },
      { label: 'Permissible FSI / FAR', value: '1.50 - 2.00 (per UDCPR)' }
    ],
    checklist: [
      'Verify CTS / Survey number and match physical boundaries with 7/12 extract',
      'Ensure underground utility access without obstructing vehicle driveway',
      'Verify rainwater harvesting pit location at lowest gradient of site',
      'Confirm emergency egress and fire engine approach radius'
    ],
    svgType: 'site-plan'
  },
  {
    id: 4,
    slug: 'views',
    sheetNo: 'SBC-DWG-04',
    title: 'Views (3D Elevation & Axonometric)',
    marathiHindiTitle: '3D दृश्य व आकर्षक एलिव्हेशन रेंडर्स (3D Perspectives)',
    category: 'Architectural',
    scale: 'N.T.S. (Isometric / Perspective)',
    purpose: 'Photorealistic and axonometric 3D visual representations showing exterior textures, materials, and lighting aesthetics.',
    description: 'Complete 3D visual suite giving clients and site execution teams crystal clear visualization of modern facade elements (groove louvers, wooden finish HPL sheets, CNC metal jalis, double-height glass, and landscape integration).',
    isCodeRef: 'Architectural Presentation Standards & IS 962',
    deliverables: [
      'High-Definition Front 3D Perspective Render (Day & Dusk lighting)',
      'Corner Isometric Axonometric Cutaway Views',
      'Material & Texture Color Palette Specification Chart',
      'Exterior Architectural Lighting & Profile LED Placement Schemes'
    ],
    keyParameters: [
      { label: 'Facade Materials', value: 'Travertine stone finish, HPL slats, Textured Paint' },
      { label: 'Balcony Railing', value: 'Toughened Glass 12mm with SS 304 spigots' },
      { label: 'Lighting Style', value: 'Warm 3000K Architectural Up-Down facade lights' },
      { label: 'Roof Feature', value: 'Pergola MS structure with tempered glass' }
    ],
    checklist: [
      'Verify material weather durability for Solapur climatic conditions',
      'Check overhang projections for adequate sun shading (Chajjas)',
      'Ensure structural feasiblity of all cantilevered 3D projections',
      'Align exterior paint colors with Asian Paints Apex Ultima specifications'
    ],
    svgType: 'views-3d'
  },
  {
    id: 5,
    slug: 'working-drawings',
    sheetNo: 'SBC-DWG-05',
    title: 'Working Drawings',
    marathiHindiTitle: 'कामाचे तांत्रिक नकाशे (Structural & Masonry Execution)',
    category: 'Execution Details',
    scale: '1:25 / 1:50',
    purpose: 'The ultimate on-site contractor reference sheets showing exact dimensions, masonry alignments, and structural grids.',
    description: 'Comprehensive working drawings with every single dimension annotated from grid-to-grid, face-of-wall to opening edge, lintel heights, sill heights, drop slabs, and electrical chases to prevent on-site rework.',
    isCodeRef: 'IS 962: Code of Practice for Architectural and Building Drawings',
    deliverables: [
      'Comprehensive Center-to-Face Masonry Dimensions',
      'Sill & Lintel Level Reference Matrix for Every Wall',
      'Drop Slab & Sunken Zone Depths with Precise Waterproofing Offsets',
      'Shaft, Duct & Pipe Chase Locations with Reinforced Collars',
      'Plinth & Parapet Execution Details'
    ],
    keyParameters: [
      { label: 'Dimensioning System', value: 'Dual Units (Millimeters & Feet-Inches)' },
      { label: 'Tolerance Level', value: 'Zero tolerance for column-beam eccentricity' },
      { label: 'Masonry Mortar Ratio', value: '1:4 for 9" walls, 1:3 for 4.5" walls' },
      { label: 'Sill Height Standard', value: '900 mm (3\' - 0") from FFL' }
    ],
    checklist: [
      'Double check that all room dimensions sum up to total plot dimension',
      'Verify beam drops do not clash with door frame heads',
      'Ensure column alignment matches structural engineer design schedules',
      'Confirm all plumbing shafts have direct maintenance access'
    ],
    svgType: 'working-drawings'
  },
  {
    id: 6,
    slug: 'elevation-drawings',
    sheetNo: 'SBC-DWG-06',
    title: 'Elevation Drawings',
    marathiHindiTitle: 'बाहेरील देखावे - पुढील, मागील व बाजूचे (Front/Rear/Side Elevations)',
    category: 'Architectural',
    scale: '1:50',
    purpose: 'Provides orthographic 2D views of all building exterior facades with vertical height datums, sill/lintel levels, and materials.',
    description: 'Orthographic architectural drawings of Front, Rear, Left, and Right facades. Marks exact floor-to-floor heights, window sill levels, plinth height above ground, chajja projections, terrace parapet heights, and exterior paint/tile finishes.',
    isCodeRef: 'IS 962 & National Building Code (NBC) 2016',
    deliverables: [
      'Front Elevation with Decorative Louvers, CNC Panels & Texture Finishes',
      'Rear Elevation showing Service Balconies, AC Outdoor Ledges & Drain Pipes',
      'Left & Right Side Elevations with Setback Projections & Chajja Slopes',
      'Vertical Height Level Markers (+0.00 Ground, +0.60 Plinth, +3.65 First Floor, +6.70 Terrace)'
    ],
    keyParameters: [
      { label: 'Plinth Height', value: '+600 mm (2\' - 0") above GL' },
      { label: 'Floor-to-Floor Height', value: '3200 mm (10\' - 6")' },
      { label: 'Terrace Parapet Height', value: '1050 mm (3\' - 6")' },
      { label: 'Window Chajja Projection', value: '450 mm (1\' - 6") with drip mould' }
    ],
    checklist: [
      'Verify drip mould (vatta) details at bottom edge of all chajjas',
      'Confirm parapet wall meets child safety height standards (minimum 1.0m)',
      'Check vertical plumbing stack concealment behind architectural fins',
      'Ensure stair cabin roof elevation adheres to permissible height limit'
    ],
    svgType: 'elevation-drawings'
  },
  {
    id: 7,
    slug: 'section-drawings',
    sheetNo: 'SBC-DWG-07',
    title: 'Section Drawings',
    marathiHindiTitle: 'उभे छेद नकाशे - जिना व इमारत (Longitudinal & Cross Sections)',
    category: 'Architectural',
    scale: '1:50 / 1:25',
    purpose: 'Vertical cutaway views through the staircase, toilets, and main rooms exposing slab thicknesses, foundation, and headroom.',
    description: 'Shows structural cross-sections (Section A-A\' through Staircase & Toilet, Section B-B\' through Living & Kitchen). Details foundation footing depth, PCC layer, plinth filling, DPC, RCC slab thickness (125mm-150mm), and staircase riser-tread geometry.',
    isCodeRef: 'IS 456:2000 & NBC 2016 Part 4 (Fire and Life Safety)',
    deliverables: [
      'Cross Section through Staircase showing Riser (150mm), Tread (275mm) & Headroom (>2.2m)',
      'Cross Section through Toilets showing Sunken Slab Drop (300mm) and Waterproofing Layers',
      'Plinth Foundation Cross-Section with Soling, PCC, and Damp Proof Course (DPC)',
      'Slab Thickness, Beam Depths, and Lintel Band Integration'
    ],
    keyParameters: [
      { label: 'RCC Slab Thickness', value: '125 mm to 150 mm M25 Grade' },
      { label: 'Staircase Riser / Tread', value: 'Riser: 150 mm | Tread: 275 mm' },
      { label: 'Sunken Slab Drop', value: '300 mm for toilet plumbing lines' },
      { label: 'Minimum Headroom', value: '2200 mm (7\' - 3") clear' }
    ],
    checklist: [
      'Verify staircase flight width is minimum 1000mm (3\' - 3")',
      'Check continuous lintel tie band in earthquake-prone zones (Zone III)',
      'Ensure DPC layer at plinth level with bitumen coating to stop dampness',
      'Confirm headroom clearance under mid-landing slab'
    ],
    svgType: 'section-drawings'
  },
  {
    id: 8,
    slug: 'electrical-layout',
    sheetNo: 'SBC-DWG-08',
    title: 'Electrical Layout',
    marathiHindiTitle: 'विद्युत मांडणी नकाशा (Wiring, Switchboards & Power Points)',
    category: 'MEP & Services',
    scale: '1:50',
    purpose: 'Specifies switchboard positions, power outlets, AC points, conduit paths, light points, and distribution board (DB) circuits.',
    description: 'Comprehensive electrical design engineered for modern high-load appliances. Specifies exact switchboard heights (1200mm from FFL), power sockets for AC/Geyser/Fridge (16A/20A), 2-way bed switches, TV console cabling, inverter circuit loop, and earthing pit.',
    isCodeRef: 'IS 732: Code of Practice for Electrical Wiring Installations & National Electrical Code (NEC)',
    deliverables: [
      'Primary & Secondary Switchboard (SB-1, SB-2...) Locations with Module Counts',
      'Ceiling Fan, Chandelier & Concealed COB/Spot Light Point Matrix',
      'High-Load Power Sockets for AC (2 Ton), Geysers (25L), Microwave & Induction',
      'Main Distribution Board (MDB) with MCB / RCCB / ELCB Phase Segregation',
      'Inverter Wiring, Internet CAT6 LAN, DTH Cable, and Pure Copper Earthing Details'
    ],
    keyParameters: [
      { label: 'Switchboard Height', value: '1200 mm (4\' - 0") from FFL' },
      { label: 'Power Socket Height', value: '300 mm (Low) / 1050 mm (Counter) from FFL' },
      { label: 'Conduit Material', value: 'Heavy Duty FRLS PVC Conduit (20mm/25mm)' },
      { label: 'Wiring Specification', value: 'Polycab/Havells Fire Retardant Copper Wires' }
    ],
    checklist: [
      'Calculate phase load balancing to avoid neutral overloading',
      'Install RCCB (30mA) for sensitive wet areas (Toilets & Kitchen)',
      'Provide dedicated 4 sq. mm wire loop for AC and Geyser circuits',
      'Ensure 2-way switches for master bed heads and staircase lighting'
    ],
    svgType: 'electrical-layout'
  },
  {
    id: 9,
    slug: 'plumbing-layout',
    sheetNo: 'SBC-DWG-09',
    title: 'Plumbing Layout',
    marathiHindiTitle: 'पाणीपुरवठा व ड्रेनेज मांडणी (Water Supply, Drainage & Sump)',
    category: 'MEP & Services',
    scale: '1:50',
    purpose: 'Maps CPVC water supply lines, UPVC/SWR sanitary drainage, gully traps, inspection chambers, and overhead tank distribution.',
    description: 'Dual plumbing engineering drawing: Hot & Cold freshwater supply lines (CPVC/PPR) from overhead tank, gravity pressure boosters, wastewater (grey water) and soil waste (black water) lines, septic tank connection, and rainwater harvesting pipeline.',
    isCodeRef: 'IS 1742: Code of Practice for Building Drainage & IS 2065: Water Supply',
    deliverables: [
      'Cold Water (Municipal + Borewell) & Solar Hot Water Piping Schematics',
      'Separate Soil Waste Pipe (110mm) & Waste Water Pipe (75mm) Stacks',
      'Gully Traps, Nahani Traps with Deep Seal (50mm water seal) to block odors',
      'Inspection Chambers (IC) with 1:40 gradient towards municipal sewer',
      'Overhead Water Tank (OHT) & Underground Sump (UGWT) Piping Loop'
    ],
    keyParameters: [
      { label: 'Water Supply Pipes', value: 'CPVC SDR 11 / Class 1 (Heavy Duty)' },
      { label: 'Drainage Pipes', value: 'UPVC / SWR Type B (Ring Fit)' },
      { label: 'Sewer Gradient', value: '1 in 40 (minimum 1 in 50)' },
      { label: 'Water Seal Depth', value: '50 mm minimum in all floor traps' }
    ],
    checklist: [
      'Conduct hydraulic pressure test (10 kg/cm² for 24h) before concealing pipes',
      'Ensure minimum 45° or 90° long radius bends for vertical drain drops',
      'Provide vent cowl on top of all soil stacks extending 1.0m above roof',
      'Separate municipal drinking line from borewell utility line'
    ],
    svgType: 'plumbing-layout'
  },
  {
    id: 10,
    slug: 'opening-schedule',
    sheetNo: 'SBC-DWG-10',
    title: 'Opening Schedule',
    marathiHindiTitle: 'दरवाजे व खिडक्यांचे वेळापत्रक (Doors, Windows & Ventilators)',
    category: 'Architectural',
    scale: '1:20 / Schedule Table',
    purpose: 'Detailed specification schedule of all door frames (Chowkhats), shutters, window types, ventilators, glass, and hardware fittings.',
    description: 'A master technical matrix listing Door/Window symbols (D1, D2, D3, W1, W2, V1), clear masonry opening sizes, frame material (CP Teak Wood / Red Meranti / UPVC / Granite frame), shutter type, glass thickness, and locking hardware.',
    isCodeRef: 'IS 4021 (Timber Door, Window and Ventilator Frames) & IS 1003',
    deliverables: [
      'Complete Opening Schedule Matrix with Dimensions (W × H × Sill/Lintel)',
      'Frame & Shutter Material Specifications (Teakwood / Flush Door / UPVC / Aluminum)',
      'Hardware & Fitting Schedule (Godrej Mortise Locks, SS Hinges, Tower Bolts, Handles)',
      'Ventilation & Daylight Ratio Calculation per NBC Standards'
    ],
    keyParameters: [
      { label: 'Main Door (MD)', value: '1200 × 2100 mm (4\' - 0" × 7\' - 0") Teakwood' },
      { label: 'Bed Room Doors (D1)', value: '900 × 2100 mm (3\' - 0" × 7\' - 0") 35mm Flush' },
      { label: 'Toilet Doors (D2)', value: '750 × 2100 mm (2\' - 6" × 7\' - 0") FRP/WPC Waterproof' },
      { label: 'Main Windows (W1)', value: '1500 × 1200 mm (5\' - 0" × 4\' - 0") 3-Track UPVC' }
    ],
    checklist: [
      'Verify holdfast placement (minimum 3 on each jamb of wooden frames)',
      'Ensure granite sill frame with 45° water drip chamfer for all windows',
      'Check mosquito mesh track integration in all living and bedroom windows',
      'Provide exhaust fan cutouts in all toilet and kitchen ventilator drawings'
    ],
    svgType: 'opening-schedule'
  },
  {
    id: 11,
    slug: 'roof-plan',
    sheetNo: 'SBC-DWG-11',
    title: 'Roof Plan',
    marathiHindiTitle: 'छताचा व टेरेसचा नकाशा (Terrace, Drainage Slopes & OHT)',
    category: 'Architectural',
    scale: '1:50',
    purpose: 'Details the terrace layout, rainwater drainage slope directions, downspout points, parapet coping, and overhead tank slab.',
    description: 'Complete roof and terrace engineering drawing showing slope gradients (1:100 toward rain spouts), water-repellent brick-bat coba waterproofing layout, solar panel placement area, stair cabin headroom, and parapet wall coping.',
    isCodeRef: 'IS 2115: Code of Practice for Flat Roof Waterproofing & IS 1346',
    deliverables: [
      'Slope Direction Arrows with High Point (+100mm) to Low Point (0mm) levels',
      'Rainwater Downspout (100mm PVC) Locations with Stainless Steel Strainers (Khura)',
      'Brick-Bat Coba / APP Membrane Waterproofing Layering Details with Chamfered Vatta',
      'Overhead Water Tank (OHT) Foundation Pedestals & Solar Water Heater Mounting Zone',
      'Parapet Wall with Weatherproof Cement Coping / Stone Band'
    ],
    keyParameters: [
      { label: 'Terrace Slope Gradient', value: '1:80 to 1:100 slope towards downspouts' },
      { label: 'Parapet Wall Height', value: '1050 mm (3\' - 6") with RCC coping' },
      { label: 'Downspout Pipe Size', value: '110 mm UV-stabilized PVC' },
      { label: 'Khura Size', value: '450 × 450 mm sunken funnel around drain' }
    ],
    checklist: [
      'Ensure continuous rounded vatta (coving 75x75mm) along all parapet junctions',
      'Conduct 72-hour water ponding test on terrace before final tile laying',
      'Check lightning arrester spike position at highest point of stair cabin',
      'Provide thermal reflective cool roof tiles / coatings to lower indoor heat'
    ],
    svgType: 'roof-plan'
  },
  {
    id: 12,
    slug: 'flooring-plan',
    sheetNo: 'SBC-DWG-12',
    title: 'Flooring Plan',
    marathiHindiTitle: 'फ्लोअरिंग व टाइल्स मांडणी नकाशा (Tile Layout, Patterns & Skirting)',
    category: 'Execution Details',
    scale: '1:50 / 1:25',
    purpose: 'Specifies start points for tile laying to eliminate odd cut pieces, transition strips, tile sizes, and anti-skid zones.',
    description: 'Sets exact tile laying grid, starting datum point (Master Point) in each room to ensure symmetrical cuts, vitrified tile sizes (800x1600mm / 600x1200mm), 100mm concealed skirting details, and anti-skid ceramic tiles in wet areas.',
    isCodeRef: 'IS 1443: Code of Practice for Laying & Finishing of Cement Concrete / Tile Floors',
    deliverables: [
      'Starting Point (Grid 0,0) for Tile Laying in Living, Dining & Bedrooms',
      'Tile Material & Size Matrix (Glazed Vitrified Tiles, Italian Marble, Wooden Plank, Anti-skid)',
      'Threshold Transition Stone Details between Rooms and Toilets (Drop of 12-25mm)',
      '100mm Wall Skirting Flush / Projected Profile Details with Epoxy Grouting'
    ],
    keyParameters: [
      { label: 'Living / Dining Tiles', value: '800 × 1600 mm (GVT High Gloss / Matt)' },
      { label: 'Bedroom Flooring', value: '600 × 1200 mm Vitrified or Wooden Finish' },
      { label: 'Balcony & Terrace', value: '300 × 300 mm R10 Anti-Skid Rustic Tiles' },
      { label: 'Grout Specification', value: 'Epoxy / Polymer-modified water-resistant grout' }
    ],
    checklist: [
      'Align tile joints across corridors and adjoining doorways',
      'Ensure tile adhesive (Type 2 per IS 15477) used for large format tiles',
      'Check floor slope in balconies (1:100) towards outward drain spout',
      'Inspect hollow sound tap test on newly laid tiles after 24 hours'
    ],
    svgType: 'flooring-plan'
  },
  {
    id: 13,
    slug: 'furniture-layout',
    sheetNo: 'SBC-DWG-13',
    title: 'Furniture Layout',
    marathiHindiTitle: 'फर्निचर मांडणी व स्पेस प्लॅनिंग (Space Planning & Ergonomics)',
    category: 'Architectural',
    scale: '1:50',
    purpose: 'Optimizes room ergonomics, circulation clearances, wardrobe positions, sofa setups, dining table, and modular kitchen workflow.',
    description: 'Human-centered ergonomic interior layout showing exact furniture dimensions (King bed, 6-seater dining, L-shaped sofa), comfortable walkways (minimum 900mm clearance), wardrobe depth (600mm), and modular kitchen Golden Work Triangle (Hob, Sink, Refrigerator).',
    isCodeRef: 'Time-Saver Standards for Interior Design and Space Planning & NBC 2016',
    deliverables: [
      'Ergonomic Furniture Footprint in Living, Bedrooms, Dining, Kitchen & Study',
      'Clearance & Circulation Pathways (Minimum 900mm primary, 750mm secondary)',
      'Modular Kitchen Layout with Golden Triangle (Hob - Sink - Refrigerator distance)',
      'Built-in Wardrobes, TV Console Depth & Bed Headboard Alignments'
    ],
    keyParameters: [
      { label: 'Master Bed Size', value: '1800 × 2000 mm (6\' - 0" × 6\' - 6" King Size)' },
      { label: 'Circulation Passage', value: '900 mm to 1050 mm minimum clear path' },
      { label: 'Kitchen Counter Depth', value: '600 mm (2\' - 0") Black Pearl / Quartz' },
      { label: 'Wardrobe Depth', value: '600 mm (2\' - 0") clear internal' }
    ],
    checklist: [
      'Ensure bed orientation follows Vastu (Head towards South or East)',
      'Check that wardrobe shutters open without hitting bedside tables',
      'Verify TV viewing distance is 2.5× to 3× the screen diagonal size',
      'Align electrical switches directly above bedside nightstands'
    ],
    svgType: 'furniture-layout'
  },
  {
    id: 14,
    slug: 'typical-details',
    sheetNo: 'SBC-DWG-14',
    title: 'Typical Details',
    marathiHindiTitle: 'स्ट्रक्चरल व आरसीसी तपशील (RCC Column, Beam, Footing & Lintel)',
    category: 'Structural',
    scale: '1:10 / 1:20 / 1:25',
    purpose: 'Standard structural engineering details: rebar anchoring, stirrup hooks (135°), column-beam joints, and lap lengths.',
    description: 'Detailed structural drawings illustrating isolated/combined footing rebar cage, column lap zones, beam shear reinforcement with 135° anti-earthquake seismic hooks, plinth beam DPC cross-section, cantilever slab reinforcement, and lintel-chajja junctions.',
    isCodeRef: 'IS 456:2000 (RCC), IS 13920:2016 (Ductile Detailing of Reinforced Concrete)',
    deliverables: [
      'Isolated Trapezoidal Footing Section with Rebar Mesh & Clear Cover (50mm)',
      'Column Reinforcement Schedule (TMT Fe-550D) with Lateral Ties / Spiral Links',
      'Continuous Beam Detailing with L/4 Top Extra Bars and Stirrup Spacing (100-150mm)',
      'Ductile Detailing with 135° Seismic Stirrup Bends and 10d Hook Extensions',
      'RCC Lintel Band & Chajja Cantilever Rebar Anchoring Details'
    ],
    keyParameters: [
      { label: 'Steel Grade', value: 'Fe-550D High Ductility TMT Bars' },
      { label: 'Concrete Grade', value: 'M25 (1:1:2) or M30 Mix Design' },
      { label: 'Clear Cover', value: 'Footing: 50mm | Column: 40mm | Beam: 25mm | Slab: 20mm' },
      { label: 'Development Length (Ld)', value: '50 × Bar Diameter (50d) in tension' }
    ],
    checklist: [
      'Verify 135° hook bend on all stirrups and ties per IS 13920',
      'Ensure rebar lap joints are staggered and located in lower stress zones',
      'Check concrete cover blocks (PVC/Concrete) tied securely before casting',
      'Confirm dowel bar extensions for future upper floor column extensions'
    ],
    svgType: 'typical-details'
  },
  {
    id: 15,
    slug: 'toilet-details',
    sheetNo: 'SBC-DWG-15',
    title: 'Toilet Details',
    marathiHindiTitle: 'शौचालय व बाथरूम तांत्रिक तपशील (Sunken Slab, Fixtures & Slope)',
    category: 'Execution Details',
    scale: '1:20 / 1:25',
    purpose: 'Detailed engineering drawings for bathrooms: wet/dry zoning, sunken slab waterproofing, plumbing fixture heights, and wall dado tiles.',
    description: 'Comprehensive bathroom and toilet engineering drawing showing 300mm sunken slab drop, multi-layer waterproofing (coba + chemical membrane), wall mixer/diverter height (1050mm), wall-hung WC center (400mm from FFL), shower head (2100mm), and glass partition detail.',
    isCodeRef: 'IS 1742 & NBC 2016 Part 9 (Plumbing Services)',
    deliverables: [
      'Toilet Floor Plan with Wet Zone (Shower) and Dry Zone (Vanity/WC) Separation',
      '4-Wall Dado Tile Elevation Layout showing Niche, Mirror & Diverter Alignment',
      'Sunken Slab Section with Waterproofing Plaster, Pipe Bedding & Light Fill (Cinder/Autoclaved)',
      'Sanitary Fixture Installation Heights Schedule (Washbasin, WC, Health Faucet, Geyser)',
      'Floor Drain Traps (Nahani Trap) with Anti-Cockroach SS Jali and 1:50 Slope'
    ],
    keyParameters: [
      { label: 'Sunken Slab Depth', value: '300 mm to 350 mm drop' },
      { label: 'Wall Diverter Height', value: '1050 mm (3\' - 6") from FFL' },
      { label: 'Shower Rose Height', value: '2100 mm (7\' - 0") from FFL' },
      { label: 'Washbasin Rim Height', value: '800 mm to 850 mm from FFL' }
    ],
    checklist: [
      'Perform 48-hour water ponding test in sunken slab before pipe filling',
      'Apply polymer-modified cementitious (PMC) waterproof coat on walls up to 2.1m in shower',
      'Ensure 12mm floor drop between dry area and shower cubicle wet area',
      'Check bottle trap and hot-cold angle valve spacing under vanity basin'
    ],
    svgType: 'toilet-details'
  }
];
