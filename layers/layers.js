var wms_layers = [];


        var lyr_EsriWorldImagery_0 = new ol.layer.Tile({
            'title': 'Esri World Imagery',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://wiki.openstreetmap.org/wiki/Esri">Terms & Feedback</a>',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_TITIKGROUNDCHECK_1 = new ol.format.GeoJSON();
var features_TITIKGROUNDCHECK_1 = format_TITIKGROUNDCHECK_1.readFeatures(json_TITIKGROUNDCHECK_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TITIKGROUNDCHECK_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TITIKGROUNDCHECK_1.addFeatures(features_TITIKGROUNDCHECK_1);
var lyr_TITIKGROUNDCHECK_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TITIKGROUNDCHECK_1, 
                style: style_TITIKGROUNDCHECK_1,
                popuplayertitle: 'TITIK GROUNDCHECK',
                interactive: true,
                title: '<img src="styles/legend/TITIKGROUNDCHECK_1.png" /> TITIK GROUNDCHECK'
            });
var format_BATAS_ADMINITRASI_AR_Kec_2 = new ol.format.GeoJSON();
var features_BATAS_ADMINITRASI_AR_Kec_2 = format_BATAS_ADMINITRASI_AR_Kec_2.readFeatures(json_BATAS_ADMINITRASI_AR_Kec_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATAS_ADMINITRASI_AR_Kec_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATAS_ADMINITRASI_AR_Kec_2.addFeatures(features_BATAS_ADMINITRASI_AR_Kec_2);
var lyr_BATAS_ADMINITRASI_AR_Kec_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATAS_ADMINITRASI_AR_Kec_2, 
                style: style_BATAS_ADMINITRASI_AR_Kec_2,
                popuplayertitle: 'BATAS_ADMINITRASI_AR_Kec',
                interactive: false,
                title: '<img src="styles/legend/BATAS_ADMINITRASI_AR_Kec_2.png" /> BATAS_ADMINITRASI_AR_Kec'
            });

lyr_EsriWorldImagery_0.setVisible(true);lyr_TITIKGROUNDCHECK_1.setVisible(true);lyr_BATAS_ADMINITRASI_AR_Kec_2.setVisible(true);
var layersList = [lyr_EsriWorldImagery_0,lyr_TITIKGROUNDCHECK_1,lyr_BATAS_ADMINITRASI_AR_Kec_2];
lyr_TITIKGROUNDCHECK_1.set('fieldAliases', {'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'Id': 'Id', 'Jenis': 'Jenis', 'Nomor': 'Nomor', 'CODE': 'CODE', 'WADMKC': 'WADMKC', });
lyr_BATAS_ADMINITRASI_AR_Kec_2.set('fieldAliases', {'WADMKC': 'WADMKC', });
lyr_TITIKGROUNDCHECK_1.set('fieldImages', {'Join_Count': 'TextEdit', 'TARGET_FID': 'TextEdit', 'Id': 'Range', 'Jenis': 'TextEdit', 'Nomor': 'TextEdit', 'CODE': 'TextEdit', 'WADMKC': 'TextEdit', });
lyr_BATAS_ADMINITRASI_AR_Kec_2.set('fieldImages', {'WADMKC': 'TextEdit', });
lyr_TITIKGROUNDCHECK_1.set('fieldLabels', {'Join_Count': 'no label', 'TARGET_FID': 'no label', 'Id': 'no label', 'Jenis': 'no label', 'Nomor': 'no label', 'CODE': 'no label', 'WADMKC': 'no label', });
lyr_BATAS_ADMINITRASI_AR_Kec_2.set('fieldLabels', {'WADMKC': 'no label', });
lyr_BATAS_ADMINITRASI_AR_Kec_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});