var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ARANMULAWARD2_2 = new ol.format.GeoJSON();
var features_ARANMULAWARD2_2 = format_ARANMULAWARD2_2.readFeatures(json_ARANMULAWARD2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ARANMULAWARD2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ARANMULAWARD2_2.addFeatures(features_ARANMULAWARD2_2);
var lyr_ARANMULAWARD2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ARANMULAWARD2_2, 
                style: style_ARANMULAWARD2_2,
                popuplayertitle: 'ARANMULAWARD2',
                interactive: false,
    title: 'ARANMULAWARD2<br />\
    <img src="styles/legend/ARANMULAWARD2_2_0.png" /> Aranmula East<br />\
    <img src="styles/legend/ARANMULAWARD2_2_1.png" /> ARANMULA WEST<br />\
    <img src="styles/legend/ARANMULAWARD2_2_2.png" /> ARATTUPUZHA<br />\
    <img src="styles/legend/ARANMULAWARD2_2_3.png" /> EDAYARANMULA NORTH<br />\
    <img src="styles/legend/ARANMULAWARD2_2_4.png" /> Erumakkadu<br />\
    <img src="styles/legend/ARANMULAWARD2_2_5.png" /> GURUKKANKUNNU<br />\
    <img src="styles/legend/ARANMULAWARD2_2_6.png" /> KALARIKKODU<br />\
    <img src="styles/legend/ARANMULAWARD2_2_7.png" /> KIDANGANNUR EAST<br />\
    <img src="styles/legend/ARANMULAWARD2_2_8.png" /> KIDANGANNUR WEST<br />\
    <img src="styles/legend/ARANMULAWARD2_2_9.png" /> KOTTA EAST<br />\
    <img src="styles/legend/ARANMULAWARD2_2_10.png" /> KOTTA WEST<br />\
    <img src="styles/legend/ARANMULAWARD2_2_11.png" /> KOTTAKAKAM<br />\
    <img src="styles/legend/ARANMULAWARD2_2_12.png" /> KURICHIMUTTAM NORTH<br />\
    <img src="styles/legend/ARANMULAWARD2_2_13.png" /> KURICHIMUTTAM SOUTH<br />\
    <img src="styles/legend/ARANMULAWARD2_2_14.png" /> MALAKKARA<br />\
    <img src="styles/legend/ARANMULAWARD2_2_15.png" /> NALKALIKKAL<br />\
    <img src="styles/legend/ARANMULAWARD2_2_16.png" /> NEERVILAKAM<br />\
    <img src="styles/legend/ARANMULAWARD2_2_17.png" /> VALLANA<br />\
    <img src="styles/legend/ARANMULAWARD2_2_18.png" /> <br />' });
var format_Location_3 = new ol.format.GeoJSON();
var features_Location_3 = format_Location_3.readFeatures(json_Location_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Location_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Location_3.addFeatures(features_Location_3);
var lyr_Location_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Location_3, 
                style: style_Location_3,
                popuplayertitle: 'Location',
                interactive: false,
                title: '<img src="styles/legend/Location_3.png" /> Location'
            });
var format_Anganawadi_4 = new ol.format.GeoJSON();
var features_Anganawadi_4 = format_Anganawadi_4.readFeatures(json_Anganawadi_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Anganawadi_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Anganawadi_4.addFeatures(features_Anganawadi_4);
var lyr_Anganawadi_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Anganawadi_4, 
                style: style_Anganawadi_4,
                popuplayertitle: 'Anganawadi',
                interactive: true,
                title: '<img src="styles/legend/Anganawadi_4.png" /> Anganawadi'
            });
var format_road02_5 = new ol.format.GeoJSON();
var features_road02_5 = format_road02_5.readFeatures(json_road02_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_road02_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_road02_5.addFeatures(features_road02_5);
var lyr_road02_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_road02_5, 
                style: style_road02_5,
                popuplayertitle: 'road02',
                interactive: false,
                title: '<img src="styles/legend/road02_5.png" /> road02'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_ARANMULAWARD2_2.setVisible(true);lyr_Location_3.setVisible(true);lyr_Anganawadi_4.setVisible(true);lyr_road02_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OSMStandard_1,lyr_ARANMULAWARD2_2,lyr_Location_3,lyr_Anganawadi_4,lyr_road02_5];
lyr_ARANMULAWARD2_2.set('fieldAliases', {'gml_parent': 'gml_parent', 'gml_pare_1': 'gml_pare_1', 'gml_id': 'gml_id', 'geom': 'geom', 'District': 'District', 'LSGD': 'LSGD', 'Ward_Name': 'Ward_Name', 'Ward_No': 'Ward_No', 'Lsgd_Type': 'Lsgd_Type', 'Created_Da': 'Created_Da', 'Surveyor': 'Surveyor', 'Mob_No': 'Mob_No', 'Remarks': 'Remarks', '_distLsgd': '_distLsgd', 'OBJECTID': 'OBJECTID', '_result': '_result', '_ulid': '_ulid', '_distLsgd2': '_distLsgd2', });
lyr_Location_3.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'barrier': 'barrier', 'highway': 'highway', 'ref': 'ref', 'address': 'address', 'is_in': 'is_in', 'place': 'place', 'man_made': 'man_made', 'other_tags': 'other_tags', });
lyr_Anganawadi_4.set('fieldAliases', {'id': 'id', 'AssetName': 'AssetName', 'Location': 'Location', 'Date': 'Date', 'LULC': 'LULC', 'Remarks': 'Remarks', 'Photo': 'Photo', 'Surveyor': 'Surveyor', 'layer': 'layer', 'path': 'path', 'Photo2': 'Photo2', 'NEAR_FID': 'NEAR_FID', 'NEAR_DIST': 'NEAR_DIST', });
lyr_road02_5.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'highway': 'highway', 'waterway': 'waterway', 'aerialway': 'aerialway', 'barrier': 'barrier', 'man_made': 'man_made', 'railway': 'railway', 'z_order': 'z_order', 'other_tags': 'other_tags', });
lyr_ARANMULAWARD2_2.set('fieldImages', {'gml_parent': 'TextEdit', 'gml_pare_1': 'TextEdit', 'gml_id': 'TextEdit', 'geom': 'TextEdit', 'District': 'TextEdit', 'LSGD': 'TextEdit', 'Ward_Name': 'TextEdit', 'Ward_No': 'TextEdit', 'Lsgd_Type': 'TextEdit', 'Created_Da': 'TextEdit', 'Surveyor': 'TextEdit', 'Mob_No': 'TextEdit', 'Remarks': 'TextEdit', '_distLsgd': 'TextEdit', 'OBJECTID': 'TextEdit', '_result': 'TextEdit', '_ulid': 'TextEdit', '_distLsgd2': 'TextEdit', });
lyr_Location_3.set('fieldImages', {'osm_id': 'TextEdit', 'name': 'TextEdit', 'barrier': 'TextEdit', 'highway': 'TextEdit', 'ref': 'TextEdit', 'address': 'TextEdit', 'is_in': 'TextEdit', 'place': 'TextEdit', 'man_made': 'TextEdit', 'other_tags': 'TextEdit', });
lyr_Anganawadi_4.set('fieldImages', {'id': 'TextEdit', 'AssetName': 'TextEdit', 'Location': 'TextEdit', 'Date': 'DateTime', 'LULC': 'TextEdit', 'Remarks': 'TextEdit', 'Photo': 'TextEdit', 'Surveyor': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'Photo2': 'ExternalResource', 'NEAR_FID': '', 'NEAR_DIST': '', });
lyr_road02_5.set('fieldImages', {'osm_id': 'TextEdit', 'name': 'TextEdit', 'highway': 'TextEdit', 'waterway': 'TextEdit', 'aerialway': 'TextEdit', 'barrier': 'TextEdit', 'man_made': 'TextEdit', 'railway': 'TextEdit', 'z_order': 'TextEdit', 'other_tags': 'TextEdit', });
lyr_ARANMULAWARD2_2.set('fieldLabels', {'gml_parent': 'no label', 'gml_pare_1': 'no label', 'gml_id': 'no label', 'geom': 'no label', 'District': 'no label', 'LSGD': 'no label', 'Ward_Name': 'inline label - always visible', 'Ward_No': 'no label', 'Lsgd_Type': 'no label', 'Created_Da': 'no label', 'Surveyor': 'no label', 'Mob_No': 'no label', 'Remarks': 'no label', '_distLsgd': 'no label', 'OBJECTID': 'no label', '_result': 'no label', '_ulid': 'no label', '_distLsgd2': 'no label', });
lyr_Location_3.set('fieldLabels', {'osm_id': 'no label', 'name': 'inline label - always visible', 'barrier': 'no label', 'highway': 'no label', 'ref': 'no label', 'address': 'no label', 'is_in': 'no label', 'place': 'no label', 'man_made': 'no label', 'other_tags': 'no label', });
lyr_Anganawadi_4.set('fieldLabels', {'id': 'no label', 'AssetName': 'inline label - always visible', 'Location': 'no label', 'Date': 'no label', 'LULC': 'no label', 'Remarks': 'no label', 'Photo': 'no label', 'Surveyor': 'no label', 'layer': 'no label', 'path': 'no label', 'Photo2': 'no label', 'NEAR_FID': 'no label', 'NEAR_DIST': 'no label', });
lyr_road02_5.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'highway': 'no label', 'waterway': 'no label', 'aerialway': 'no label', 'barrier': 'no label', 'man_made': 'no label', 'railway': 'no label', 'z_order': 'no label', 'other_tags': 'no label', });
lyr_road02_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});