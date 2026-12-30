import { practicePublication, type LogistiqueVariants } from './practice'
import { guidedLogistiqueTheory } from './banks/theorie-pratique-v152'
import flowQuestions from './banks/verifications-flux-v155.json'
import foundationQuestions from './banks/verifications-bases-v154.json'
import pilotQuestions from './banks/verifications-pilotes-v151.json'
import { module100 } from './banks/module-100-v001.generated.ts'
import { module101 } from './banks/module-101-v001.generated.ts'
import { module102 } from './banks/module-102-v001.generated.ts'
import { module103 } from './banks/module-103-v001.generated.ts'
import { module104 } from './banks/module-104-v001.generated.ts'
import { module105 } from './banks/module-105-v001.generated.ts'
import { module106 } from './banks/module-106-v001.generated.ts'
import { module107 } from './banks/module-107-v001.generated.ts'
import { module108 } from './banks/module-108-v001.generated.ts'
import { module109 } from './banks/module-109-v001.generated.ts'
import { module110 } from './banks/module-110-v001.generated.ts'
import { module201 } from './banks/module-201-v001.generated.ts'
import { module202 } from './banks/module-202-v001.generated.ts'
import { module203 } from './banks/module-203-v001.generated.ts'
import { module204 } from './banks/module-204-v001.generated.ts'
import { module205 } from './banks/module-205-v001.generated.ts'
import { module206 } from './banks/module-206-v001.generated.ts'
import { module207 } from './banks/module-207-v001.generated.ts'
import { module208 } from './banks/module-208-v001.generated.ts'
import { module209 } from './banks/module-209-v001.generated.ts'
import { module301 } from './banks/module-301-v001.generated.ts'
import { module302 } from './banks/module-302-v001.generated.ts'
import { module303 } from './banks/module-303-v001.generated.ts'
import { module304 } from './banks/module-304-v001.generated.ts'
import { module305 } from './banks/module-305-v001.generated.ts'
import { module306 } from './banks/module-306-v001.generated.ts'
import { module307 } from './banks/module-307-v001.generated.ts'
import { module308 } from './banks/module-308-v001.generated.ts'
import { module309 } from './banks/module-309-v001.generated.ts'
import { module310 } from './banks/module-310-v001.generated.ts'
import { module311 } from './banks/module-311-v001.generated.ts'
import { module312 } from './banks/module-312-v001.generated.ts'
import { module401 } from './banks/module-401-v001.generated.ts'
import { module402 } from './banks/module-402-v001.generated.ts'
import { module403 } from './banks/module-403-v001.generated.ts'
import { module404 } from './banks/module-404-v001.generated.ts'
import { module405 } from './banks/module-405-v001.generated.ts'
import { module406 } from './banks/module-406-v001.generated.ts'
import { module407 } from './banks/module-407-v001.generated.ts'
import { module408 } from './banks/module-408-v001.generated.ts'
import { module409 } from './banks/module-409-v001.generated.ts'
import { module410 } from './banks/module-410-v001.generated.ts'
import { module501 } from './banks/module-501-v001.generated.ts'
import { module502 } from './banks/module-502-v001.generated.ts'
import { module503 } from './banks/module-503-v001.generated.ts'
import { module504 } from './banks/module-504-v001.generated.ts'
import { module505 } from './banks/module-505-v001.generated.ts'
import { module506 } from './banks/module-506-v001.generated.ts'
import { module601 } from './banks/module-601-v001.generated.ts'
import { module602 } from './banks/module-602-v001.generated.ts'
import { module603 } from './banks/module-603-v001.generated.ts'
import { module604 } from './banks/module-604-v001.generated.ts'
import { module605 } from './banks/module-605-v001.generated.ts'
import { module606 } from './banks/module-606-v001.generated.ts'
import { module607 } from './banks/module-607-v001.generated.ts'
import { module608 } from './banks/module-608-v001.generated.ts'
import { module609 } from './banks/module-609-v001.generated.ts'
import { module610 } from './banks/module-610-v001.generated.ts'
import { module611 } from './banks/module-611-v001.generated.ts'
import { module612 } from './banks/module-612-v001.generated.ts'
import { module613 } from './banks/module-613-v001.generated.ts'
import { module614 } from './banks/module-614-v001.generated.ts'
import { module615 } from './banks/module-615-v001.generated.ts'
import { module616 } from './banks/module-616-v001.generated.ts'
import { module701 } from './banks/module-701-v001.generated.ts'
import { module702 } from './banks/module-702-v001.generated.ts'
import { module703 } from './banks/module-703-v001.generated.ts'
import { module704 } from './banks/module-704-v001.generated.ts'
import { module705 } from './banks/module-705-v001.generated.ts'
import { module801 } from './banks/module-801-v001.generated.ts'
import { module802 } from './banks/module-802-v001.generated.ts'
import { module803 } from './banks/module-803-v001.generated.ts'
import { module804 } from './banks/module-804-v001.generated.ts'
import { module805 } from './banks/module-805-v001.generated.ts'
import { module806 } from './banks/module-806-v001.generated.ts'
import { module807 } from './banks/module-807-v001.generated.ts'
import { module808 } from './banks/module-808-v001.generated.ts'
import { module809 } from './banks/module-809-v001.generated.ts'
import { module901 } from './banks/module-901-v001.generated.ts'
import { module902 } from './banks/module-902-v001.generated.ts'
import { illustratedReferences } from './banks/references-v002.generated.ts'
import { module100 as theory100 } from './banks/module-100-v002.generated.ts'
import { module102 as theory102 } from './banks/module-102-v002.generated.ts'
import { module103 as theory103 } from './banks/module-103-v002.generated.ts'
import { module104 as theory104 } from './banks/module-104-v002.generated.ts'
import { module105 as theory105 } from './banks/module-105-v002.generated.ts'
import { module106 as theory106 } from './banks/module-106-v002.generated.ts'
import { module107 as theory107 } from './banks/module-107-v002.generated.ts'
import { module108 as theory108 } from './banks/module-108-v002.generated.ts'
import { module109 as theory109 } from './banks/module-109-v002.generated.ts'
import { module110 as theory110 } from './banks/module-110-v002.generated.ts'
import { module201 as theory201 } from './banks/module-201-v002.generated.ts'
import { module202 as theory202 } from './banks/module-202-v002.generated.ts'
import { module203 as theory203 } from './banks/module-203-v002.generated.ts'
import { module204 as theory204 } from './banks/module-204-v002.generated.ts'
import { module205 as theory205 } from './banks/module-205-v002.generated.ts'
import { module206 as theory206 } from './banks/module-206-v002.generated.ts'
import { module207 as theory207 } from './banks/module-207-v002.generated.ts'
import { module208 as theory208 } from './banks/module-208-v002.generated.ts'
import { module209 as theory209 } from './banks/module-209-v002.generated.ts'
import { module101 as theory101 } from './banks/module-101-v002.generated.ts'
import { module306 as theory306 } from './banks/module-306-v002.generated.ts'
import { module407 as theory407 } from './banks/module-407-v002.generated.ts'
import { module409 as theory409 } from './banks/module-409-v002.generated.ts'
import { module301 as theory301 } from './banks/module-301-v002.generated.ts'
import { module302 as theory302 } from './banks/module-302-v002.generated.ts'
import { module303 as theory303 } from './banks/module-303-v002.generated.ts'
import { module304 as theory304 } from './banks/module-304-v002.generated.ts'
import { module305 as theory305 } from './banks/module-305-v002.generated.ts'
import { module307 as theory307 } from './banks/module-307-v002.generated.ts'
import { module308 as theory308 } from './banks/module-308-v002.generated.ts'
import { module309 as theory309 } from './banks/module-309-v002.generated.ts'
import { module310 as theory310 } from './banks/module-310-v002.generated.ts'
import { module311 as theory311 } from './banks/module-311-v002.generated.ts'
import { module312 as theory312 } from './banks/module-312-v002.generated.ts'
import { module401 as theory401 } from './banks/module-401-v002.generated.ts'
import { module402 as theory402 } from './banks/module-402-v002.generated.ts'
import { module403 as theory403 } from './banks/module-403-v002.generated.ts'
import { module404 as theory404 } from './banks/module-404-v002.generated.ts'
import { module405 as theory405 } from './banks/module-405-v002.generated.ts'
import { module406 as theory406 } from './banks/module-406-v002.generated.ts'
import { module408 as theory408 } from './banks/module-408-v002.generated.ts'
import { module410 as theory410 } from './banks/module-410-v002.generated.ts'
import { module501 as theory501 } from './banks/module-501-v002.generated.ts'
import { module502 as theory502 } from './banks/module-502-v002.generated.ts'
import { module503 as theory503 } from './banks/module-503-v002.generated.ts'
import { module504 as theory504 } from './banks/module-504-v002.generated.ts'
import { module505 as theory505 } from './banks/module-505-v002.generated.ts'
import { module506 as theory506 } from './banks/module-506-v002.generated.ts'
import { module601 as theory601 } from './banks/module-601-v002.generated.ts'
import { module602 as theory602 } from './banks/module-602-v002.generated.ts'
import { module603 as theory603 } from './banks/module-603-v002.generated.ts'
import { module604 as theory604 } from './banks/module-604-v002.generated.ts'
import { module605 as theory605 } from './banks/module-605-v002.generated.ts'
import { module606 as theory606 } from './banks/module-606-v002.generated.ts'
import { module607 as theory607 } from './banks/module-607-v002.generated.ts'
import { module608 as theory608 } from './banks/module-608-v002.generated.ts'
import { module609 as theory609 } from './banks/module-609-v002.generated.ts'
import { module610 as theory610 } from './banks/module-610-v002.generated.ts'
import { module611 as theory611 } from './banks/module-611-v002.generated.ts'
import { module612 as theory612 } from './banks/module-612-v002.generated.ts'
import { module613 as theory613 } from './banks/module-613-v002.generated.ts'
import { module614 as theory614 } from './banks/module-614-v002.generated.ts'
import { module615 as theory615 } from './banks/module-615-v002.generated.ts'
import { module616 as theory616 } from './banks/module-616-v002.generated.ts'
import { module701 as theory701 } from './banks/module-701-v002.generated.ts'
import { module702 as theory702 } from './banks/module-702-v002.generated.ts'
import { module703 as theory703 } from './banks/module-703-v002.generated.ts'
import { module704 as theory704 } from './banks/module-704-v002.generated.ts'
import { module705 as theory705 } from './banks/module-705-v002.generated.ts'
import { module801 as theory801 } from './banks/module-801-v002.generated.ts'
import { module802 as theory802 } from './banks/module-802-v002.generated.ts'
import { module803 as theory803 } from './banks/module-803-v002.generated.ts'
import { module804 as theory804 } from './banks/module-804-v002.generated.ts'
import { module805 as theory805 } from './banks/module-805-v002.generated.ts'
import { module806 as theory806 } from './banks/module-806-v002.generated.ts'
import { module807 as theory807 } from './banks/module-807-v002.generated.ts'
import { module808 as theory808 } from './banks/module-808-v002.generated.ts'
import { module809 as theory809 } from './banks/module-809-v002.generated.ts'
import { module901 as theory901 } from './banks/module-901-v002.generated.ts'
import { module902 as theory902 } from './banks/module-902-v002.generated.ts'
import { foundationExercises } from './banks/fondations-exercices-v003'
import { serviceClientExercises } from './banks/service-client-exercices-v003'
import { module101 as illustratedHistory } from './banks/module-101-v003.generated.ts'
import { module101 as historyMaps } from './banks/module-101-v004.generated.ts'
import { module100 as reviewed100 } from './banks/module-100-v003.generated.ts'
import { module102 as reviewed102 } from './banks/module-102-v003.generated.ts'
import { module103 as reviewed103 } from './banks/module-103-v003.generated.ts'
import { module103 as illustratedObjectives } from './banks/module-103-v004.generated.ts'
import { module104 as reviewed104 } from './banks/module-104-v003.generated.ts'
import { module105 as reviewed105 } from './banks/module-105-v003.generated.ts'
import { module106 as reviewed106 } from './banks/module-106-v003.generated.ts'
import { module107 as reviewed107 } from './banks/module-107-v003.generated.ts'
import { module108 as reviewed108 } from './banks/module-108-v003.generated.ts'
import { module109 as reviewed109 } from './banks/module-109-v003.generated.ts'
import { module110 as reviewed110 } from './banks/module-110-v003.generated.ts'
import { module201 as reviewed201 } from './banks/module-201-v003.generated.ts'
import { module202 as reviewed202 } from './banks/module-202-v003.generated.ts'
import { module203 as reviewed203 } from './banks/module-203-v003.generated.ts'
import { module204 as reviewed204 } from './banks/module-204-v003.generated.ts'
import { module205 as reviewed205 } from './banks/module-205-v003.generated.ts'
import { module206 as reviewed206 } from './banks/module-206-v003.generated.ts'
import { module207 as reviewed207 } from './banks/module-207-v003.generated.ts'
import { module208 as reviewed208 } from './banks/module-208-v003.generated.ts'
import { module209 as reviewed209 } from './banks/module-209-v003.generated.ts'
import { module301 as reviewed301 } from './banks/module-301-v003.generated.ts'
import { module302 as reviewed302 } from './banks/module-302-v003.generated.ts'
import { module303 as reviewed303 } from './banks/module-303-v003.generated.ts'
import { module304 as reviewed304 } from './banks/module-304-v003.generated.ts'
import { module305 as reviewed305 } from './banks/module-305-v003.generated.ts'
import { module306 as reviewed306 } from './banks/module-306-v003.generated.ts'
import { module307 as reviewed307 } from './banks/module-307-v003.generated.ts'
import { module308 as reviewed308 } from './banks/module-308-v003.generated.ts'
import { module309 as reviewed309 } from './banks/module-309-v003.generated.ts'
import { module310 as reviewed310 } from './banks/module-310-v003.generated.ts'
import { module311 as reviewed311 } from './banks/module-311-v003.generated.ts'
import { module312 as reviewed312 } from './banks/module-312-v003.generated.ts'
import { module401 as reviewed401 } from './banks/module-401-v003.generated.ts'
import { module402 as reviewed402 } from './banks/module-402-v003.generated.ts'
import { module403 as reviewed403 } from './banks/module-403-v003.generated.ts'
import { module404 as reviewed404 } from './banks/module-404-v003.generated.ts'
import { module405 as reviewed405 } from './banks/module-405-v003.generated.ts'
import { module406 as reviewed406 } from './banks/module-406-v003.generated.ts'
import { module407 as reviewed407 } from './banks/module-407-v003.generated.ts'
import { module408 as reviewed408 } from './banks/module-408-v003.generated.ts'
import { module409 as reviewed409 } from './banks/module-409-v003.generated.ts'
import { module410 as reviewed410 } from './banks/module-410-v003.generated.ts'
import { module501 as reviewed501 } from './banks/module-501-v003.generated.ts'
import { module502 as reviewed502 } from './banks/module-502-v003.generated.ts'
import { module503 as reviewed503 } from './banks/module-503-v003.generated.ts'
import { module504 as reviewed504 } from './banks/module-504-v003.generated.ts'
import { module505 as reviewed505 } from './banks/module-505-v003.generated.ts'
import { module506 as reviewed506 } from './banks/module-506-v003.generated.ts'
import { module601 as reviewed601 } from './banks/module-601-v003.generated.ts'
import { module602 as reviewed602 } from './banks/module-602-v003.generated.ts'
import { module603 as reviewed603 } from './banks/module-603-v003.generated.ts'
import { module604 as reviewed604 } from './banks/module-604-v003.generated.ts'
import { module605 as reviewed605 } from './banks/module-605-v003.generated.ts'
import { module606 as reviewed606 } from './banks/module-606-v003.generated.ts'
import { module607 as reviewed607 } from './banks/module-607-v003.generated.ts'
import { module608 as reviewed608 } from './banks/module-608-v003.generated.ts'
import { module609 as reviewed609 } from './banks/module-609-v003.generated.ts'
import { module610 as reviewed610 } from './banks/module-610-v003.generated.ts'
import { module611 as reviewed611 } from './banks/module-611-v003.generated.ts'
import { module612 as reviewed612 } from './banks/module-612-v003.generated.ts'
import { module613 as reviewed613 } from './banks/module-613-v003.generated.ts'
import { module614 as reviewed614 } from './banks/module-614-v003.generated.ts'
import { module615 as reviewed615 } from './banks/module-615-v003.generated.ts'
import { module616 as reviewed616 } from './banks/module-616-v003.generated.ts'
import { module701 as reviewed701 } from './banks/module-701-v003.generated.ts'
import { module702 as reviewed702 } from './banks/module-702-v003.generated.ts'
import { module703 as reviewed703 } from './banks/module-703-v003.generated.ts'
import { module704 as reviewed704 } from './banks/module-704-v003.generated.ts'
import { module705 as reviewed705 } from './banks/module-705-v003.generated.ts'
import { module801 as reviewed801 } from './banks/module-801-v003.generated.ts'
import { module802 as reviewed802 } from './banks/module-802-v003.generated.ts'
import { module803 as reviewed803 } from './banks/module-803-v003.generated.ts'
import { module804 as reviewed804 } from './banks/module-804-v003.generated.ts'
import { module805 as reviewed805 } from './banks/module-805-v003.generated.ts'
import { module806 as reviewed806 } from './banks/module-806-v003.generated.ts'
import { module807 as reviewed807 } from './banks/module-807-v003.generated.ts'
import { module808 as reviewed808 } from './banks/module-808-v003.generated.ts'
import { module809 as reviewed809 } from './banks/module-809-v003.generated.ts'
import { module901 as reviewed901 } from './banks/module-901-v003.generated.ts'
import { module902 as reviewed902 } from './banks/module-902-v003.generated.ts'
import { foundationAndServiceMathReview } from './banks/relecture-maths-v004'
import { procurementExercises } from './banks/approvisionnement-exercices-v004'
import { dossierExercises400 } from './banks/dossiers-400-v005.generated.ts'
import { dossierExercises500 } from './banks/dossiers-500-v005.generated.ts'
import { dossierExercises600 } from './banks/dossiers-600-v005.generated.ts'
import { dossierExercises700 } from './banks/dossiers-700-v005.generated.ts'
import { dossierExercises800 } from './banks/dossiers-800-v005.generated.ts'
import { dossierExercises900 } from './banks/dossiers-900-v005.generated.ts'
import { dossierExercises100 } from './banks/dossiers-100-v005.generated.ts'
import { dossierExercises200 } from './banks/dossiers-200-v005.generated.ts'
import { dossierExercises300 } from './banks/dossiers-300-v005.generated.ts'
import { module306 as illustrated306 } from './banks/module-306-v004.generated.ts'
import { supportsGlossaryAdditions } from './banks/supports-glossaires-v002'
import { logistiqueGapExercises } from './banks/textes-a-trous-v006'
import { illustrateLogistiqueGlossaries } from './banks/glossaires-illustres-v003'
import { logistiqueTableExercises } from './banks/tableaux-v007'
import { module306 as palletTypes306 } from './banks/module-306-v005.generated.ts'
import { module403 as storageTypes403 } from './banks/module-403-v005.generated.ts'
import { module404 as storageTypes404 } from './banks/module-404-v005.generated.ts'
import { module403 as storageArrangements403 } from './banks/module-403-v006.generated.ts'
import { module408 as storageArrangements408 } from './banks/module-408-v005.generated.ts'
import {
  palletAndStorageFigures, palletAndStorageTerms, storageArrangementFigures, storageArrangementTerms,
} from './banks/glossaires-palettes-stockage-v004'
import { logistiqueAcquisitionExercises } from './banks/acquis-v008'
import { logistiqueResponseExercises, logistiqueStructuredExercises } from './banks/reponses-v009'
import { logistiqueChoiceExercises } from './banks/choix-v011'
import { logistiqueDocumentExercises } from './banks/documents-v012'
import { logistiqueMatchingExercises } from './banks/associations-v013'
import { logistiqueComplementaryFormats } from './banks/complementaires-v015'
import { logistiqueMixedCases } from './banks/cas-mixtes-v016'
import { logistiqueProcessExercises } from './banks/processus-v017'
import { logistiqueChartExercises } from './banks/graphiques-v018'
import { logistiqueApplicationExercises } from './banks/applications-v019'
import { module405 as photoSafety405 } from './banks/module-405-v004.generated.ts'
import { module406 as photoAllocation406 } from './banks/module-406-v004.generated.ts'
import { module408 as photoWarehouse408 } from './banks/module-408-v006.generated.ts'
import { module503 as photoProduction503 } from './banks/module-503-v004.generated.ts'
import { module504 as photoProduction504 } from './banks/module-504-v004.generated.ts'
import { module601 as photoDistribution601 } from './banks/module-601-v004.generated.ts'
import { module602 as photoDistribution602 } from './banks/module-602-v004.generated.ts'
import { module603 as photoDistribution603 } from './banks/module-603-v004.generated.ts'
import { module604 as photoDistribution604 } from './banks/module-604-v004.generated.ts'
import { module605 as photoDistribution605 } from './banks/module-605-v004.generated.ts'
import { module606 as photoDistribution606 } from './banks/module-606-v004.generated.ts'
import { module607 as photoDistribution607 } from './banks/module-607-v004.generated.ts'
import { module105 as hazardPictograms105 } from './banks/module-105-v004.generated.ts'
import { illustratedGoods } from './banks/module-105-theorie-illustree-v042'
import { module405 as hazardPictograms405 } from './banks/module-405-v005.generated.ts'
import { illustratedWarehouseSafety } from './banks/module-405-theorie-illustree-v043'
import { illustratedWarehouseOrganisation } from './banks/module-408-theorie-illustree-v044'
import { reviewLogistiqueProcessWording } from './banks/flux-formulations-v045'
import { illustrateAirTransportGlossary, illustratedAirTransport } from './banks/module-608-fret-illustre-v046'
import { logistiquePhotoChoices } from './banks/qcm-photos-v047'
import { reviewLogistiqueMeasurementsWording } from './banks/mesures-formulations-v048'
import { illustrateNavigationGlossary, illustratedNavigation } from './banks/module-609-navigation-illustree-v049'
import { shareLogistiqueGlossaryPhotos } from './banks/glossaires-photos-partagees-v050'
import { illustrateCombinedTransportGlossary, illustratedCombinedTransport } from './banks/module-610-transport-illustre-v051'
import { illustrateLogistiqueModules } from './banks/module-photos'
import { preparationAndRoutePhotos } from './banks/module-611-612-photos-v052'
import { serviceAndDepositPhotos } from './banks/module-613-614-photos-v053'
import { sortingAndDistributionPhotos } from './banks/module-615-616-photos-v054'
import { illustrateLogistiqueDistributionLists } from './banks/distribution-listes-illustrees-v055'
import { inventoryPhotos } from './banks/module-701-photos-v056'
import { costsAndPersonnelPhotos } from './banks/module-702-703-photos-v057'
import { indicatorsAndProfitabilityPhotos } from './banks/module-704-705-photos-v058'
import { illustrateLogistiqueInventoryAndFinanceLists } from './banks/inventaire-finances-tableaux-v059'
import { reviewLogistiqueInventoryAndFinanceWording } from './banks/inventaire-finances-formulations-v060'
import { identificationExamples } from './banks/module-801-exemples-v061'
import { digitalWorkPhotos } from './banks/module-802-804-809-photos-v062'
import { documentAndSpreadsheetExamples } from './banks/module-805-806-exemples-v063'
import { presentationAndNotebookExamples } from './banks/module-807-808-exemples-v063'
import { illustrateLogistiqueComputingLists } from './banks/informatique-listes-illustrees-v064'
import { reviewLogistiqueComputingWording } from './banks/informatique-formulations-v065'
import { reviewLogistiqueProjectWording } from './banks/projets-formulations-v066'
import { illustrateLogistiqueProjects } from './banks/modules-901-902-visuels-v067'
import { foundationListIllustrations } from './banks/fondations-listes-illustrees-v068'
import { serviceListIllustrations } from './banks/service-client-listes-illustrees-v069'
import { procurementListIllustrations } from './banks/approvisionnement-listes-illustrees-v070'
import { storageListIllustrations } from './banks/stockage-listes-illustrees-v071'
import { goodsPromptReview } from './banks/marchandises-formulations-v072'
import { wastePromptReview } from './banks/dechets-formulations-v073'
import { environmentDataStockPromptReview } from './banks/environnement-donnees-stocks-formulations-v074'
import { relationTeamPromptReview } from './banks/relation-et-equipe-formulations-v075'
import { marketCommunicationPromptReview } from './banks/marche-marketing-communication-formulations-v076'
import { salesSupportPromptReview, salesSupportQuestionReview } from './banks/avant-vente-vente-sav-formulations-v077'
import { procurementPromptReview, procurementQuestionReview } from './banks/approvisionnement-formulations-v102'
import { storagePromptReview, storageQuestionReview } from './banks/stockage-formulations-v103'
import { productionPromptReview, productionQuestionReview } from './banks/production-formulations-v104'
import { distributionPromptReview, distributionQuestionReview } from './banks/distribution-formulations-v105'
import { illustrateFoundationChapters } from './banks/fondations-chapitres-illustres-v078'
import { ancienneBanqueQuestions } from './banks/ancienne-banque-questions-v079'
import { ancienneBanqueCas } from './banks/ancienne-banque-cas-v079'
import { ancienneBanqueMesures } from './banks/ancienne-banque-metrologie-v080'
import { ancienneBanqueSupports, ancienneBanqueManutention } from './banks/ancienne-banque-manutention-v080'
import { ancienneBanqueIdentification } from './banks/ancienne-banque-identification-v080'
import { ancienneBanqueConservation } from './banks/ancienne-banque-conservation-v080'
import { ancienneBanqueAppel } from './banks/ancienne-banque-cas-v080'
import { ancienneBanqueFormationV081 } from './banks/ancienne-banque-cas-v081'
import { ancienneBanqueMarchandisesV081 } from './banks/ancienne-banque-marchandises-v081'
import { ancienneBanqueStockageV081 } from './banks/ancienne-banque-stockage-v081'
import { ancienneBanqueRayonnagesV082, ancienneBanqueSitesV082 } from './banks/ancienne-banque-stockage-v082'
import { ancienneBanqueFicheDeStockV083 } from './banks/ancienne-banque-cas-v083'
import { ancienneBanqueFluxV083 } from './banks/ancienne-banque-flux-v083'
import { ancienneBanqueLedgerV084 } from './banks/ancienne-banque-cas-v084'
import { ancienneBanqueFluxV084 } from './banks/ancienne-banque-flux-v084'
import { ancienneBanqueInventaireV084 } from './banks/ancienne-banque-inventaire-v084'
import { ancienneBanquePreparationV085 } from './banks/ancienne-banque-preparation-v085'
import { ancienneBanqueDistributionV085 } from './banks/ancienne-banque-distribution-v085'
import { ancienneBanqueCommerceV086 } from './banks/ancienne-banque-commerce-v086'
import { ancienneBanquePostaleV086 } from './banks/ancienne-banque-postale-v086'
import { ancienneBanqueTourneesV086 } from './banks/ancienne-banque-cas-v086'
import { ancienneBanqueVaseV087 } from './banks/ancienne-banque-cas-v087'
import { ancienneBanqueEmballageV087 } from './banks/ancienne-banque-emballage-v087'
import { ancienneBanqueEmballageV088 } from './banks/ancienne-banque-emballage-v088'
import { ancienneBanqueContenantsV089, ancienneBanqueDispoboxV089 } from './banks/ancienne-banque-contenants-v089'
import { ancienneBanqueMarquagesV090 } from './banks/ancienne-banque-marquages-v090'
import { ancienneBanqueCasFerroviaireV091 } from './banks/ancienne-banque-cas-ferroviaire-v091'
import { ancienneBanqueCasProduitsFraisV093 } from './banks/ancienne-banque-cas-produits-frais-v093'
import { ancienneBanqueCasAutomobileV094 } from './banks/ancienne-banque-cas-automobile-v094'
import { ancienneBanquePrestationsPostalesV095 } from './banks/ancienne-banque-prestations-postales-v095'
import { restitutionSixBV095 } from './banks/restitution-logistique-v095'
import { casAvecEspacesDeReponseV096 } from './banks/ancienne-banque-reponses-cas-v096'
import { ancienneBanqueAdressagePostalV097 } from './banks/ancienne-banque-adressage-postal-v097'
import { distributionPostaleV098 } from './banks/ancienne-banque-distribution-postale-v098'
import { navigationEtAirV098 } from './banks/ancienne-banque-navigation-et-air-v098'
import { casPostauxV098 } from './banks/ancienne-banque-poste-cas-v098'
import { carteDouaniereV098, casTraficCombineV098 } from './banks/ancienne-banque-trafic-combine-v098'
import { transportsTerrestresV098 } from './banks/ancienne-banque-transports-terrestres-v098'
import { casPortV099 } from './banks/ancienne-banque-cas-port-v099'
import { casPalettesV099, cerclageV099 } from './banks/ancienne-banque-cerclage-v099'
import { casDomainesV099, fondementsV099 } from './banks/ancienne-banque-fondements-v099'
import { casCamionV099, forcesV099 } from './banks/ancienne-banque-forces-v099'
import { interfacesV099 } from './banks/ancienne-banque-interfaces-v099'
import { visuelsHistoriquesV099 } from './banks/ancienne-banque-visuels-v099'
import { casChaisesV100, casVasesV100, communicationV100 } from './banks/ancienne-banque-communication-v100'
import { fondementsV100 } from './banks/ancienne-banque-fondements-v100'
import { marcheV100 } from './banks/ancienne-banque-marche-v100'
import { casControleLotsV100, qualiteV100 } from './banks/ancienne-banque-qualite-v100'
import { casCaroV100, casTeleviseurV100, serviceV100 } from './banks/ancienne-banque-service-v100'
import { casRepasV101, casSilosV101 } from './banks/ancienne-banque-calculs-v101'
import { marcheV101 } from './banks/ancienne-banque-marche-v101'
import { casMeubleV101, casPainV101, productionV101 } from './banks/ancienne-banque-production-v101'
import { productionV108 } from './banks/ancienne-banque-production-v108'
import { etudeMarcheV101, venteV101 } from './banks/ancienne-banque-vente-v101'
import { casIntentionsV101, casLettreV101, publicitesV101 } from './banks/ancienne-banque-visuels-v101'
import { reviewLogistiquePrompts } from './banks/relecture-formulations'
import { illustrateLogistiqueChapters, illustrateLogistiqueLists } from './banks/theory-list-illustrations'
import { chapters100To400 } from './banks/chapitres-100-400-illustres-v106'
import { chapters500To900 } from './banks/chapitres-500-900-illustres-v107'
import { evaluerEquivalencesHistoriques, historiqueV109 } from './banks/ancienne-banque-reception-v109'
import { evaluerVenteHistorique, historiqueV110 } from './banks/ancienne-banque-vente-et-reception-v110'
import { corrigerEmpilagesHistoriques, historiqueV111 } from './banks/ancienne-banque-supports-v111'
import { historiqueV112 } from './banks/ancienne-banque-reperes-v112'
import { historiqueV113 } from './banks/ancienne-banque-reperes-v113'
import { entrainementsReceptionProductionV114 } from './banks/entrainements-reception-production-v114'
import { logistiqueSupportAndStoragePhotoChoices } from './banks/qcm-photos-v115'
import { cadencesV116, casWallautoV116 } from './banks/ancienne-banque-automobile-v116'
import { casCutCutV116, casMarcheCutCutV116, matieresV116 } from './banks/ancienne-banque-cutcut-v116'
import { casMarquagesV116, marquagesV116 } from './banks/ancienne-banque-marquages-v116'
import { nomenclaturesV116 } from './banks/ancienne-banque-nomenclatures-v116'
import { casBulletinV116, receptionV116 } from './banks/ancienne-banque-reception-v116'
import { stocksV116 } from './banks/ancienne-banque-stocks-v116'
import { evaluerQuestionsStructureesHistoriques } from './banks/ancienne-banque-baremes-v117'
import { evaluerEtapesHistoriquesV118 } from './banks/ancienne-banque-etapes-evaluees-v118'
import { evaluerFondationsHistoriquesV119 } from './banks/ancienne-banque-fondations-evaluees-v119'
import { evaluerServiceClientHistoriqueV120 } from './banks/ancienne-banque-service-client-evaluee-v120'
import { evaluerApprovisionnementHistoriqueV121 } from './banks/ancienne-banque-approvisionnement-evaluee-v121'
import { evaluerStockageManutentionHistoriqueV122 } from './banks/ancienne-banque-stockage-manutention-evaluee-v122'
import { evaluerDistributionTransportsHistoriqueV123 } from './banks/ancienne-banque-distribution-transports-evaluee-v123'
import { evaluerFicoIctHistoriquesV124 } from './banks/ancienne-banque-fico-ict-evaluee-v124'
import { resumesFondationsV125 } from './banks/resumes-fondations-100-104-v125'
import { resumesFondationsV126 } from './banks/resumes-fondations-105-110-v126'
import { resumesServiceClientV127 } from './banks/resumes-service-client-201-205-v127'
import { resumesServiceClientV128 } from './banks/resumes-service-client-206-209-v128'
import { resumesApprovisionnementV129 } from './banks/resumes-approvisionnement-301-306-v129'
import { resumesApprovisionnementV130 } from './banks/resumes-approvisionnement-307-312-v130'
import { resumesStockageManutentionV131 } from './banks/resumes-stockage-manutention-401-405-v131'
import { resumesStockageManutentionV132 } from './banks/resumes-stockage-manutention-406-410-v132'
import { resumesProductionV133 } from './banks/resumes-production-501-506-v133'
import { resumesDistributionTransportsV134 } from './banks/resumes-distribution-transports-601-605-v134'
import { resumesTransportsV135 } from './banks/resumes-distribution-transports-606-610-v135'
import { resumesFinDistributionV136 } from './banks/resumes-distribution-transports-611-616-v136'
import { resumesFicoV137 } from './banks/resumes-fico-701-705-v137'
import { resumesIdentificationOutilsV138 } from './banks/resumes-ict-801-803-v138'
import { resumesEntWordV139 } from './banks/resumes-ict-804-805-v139'
import { resumesBureautiqueControleV140 } from './banks/resumes-ict-806-809-v140'
import { resumesIntegrateV141 } from './banks/resumes-integrate-901-902-v141'
import { foundationsAndServiceAdditions, storageOptionFoundations, type TheoryAdditions } from './banks/revue-pdf-100-200-v143'
import { procurementAdditions, procurementCompleteAdditions, storageOptionProcurement } from './banks/revue-pdf-300-v143'
import { storageOptionWarehouse, warehouseAndProductionAdditions } from './banks/revue-pdf-400-500-v143'
import { distribution617To621 } from './banks/distribution-617-621-v144'
import { distribution622To627 } from './banks/distribution-622-627-v144'
import { distributionFalc } from './banks/distribution-falc-v145'
import { distributionIllustrations, illustrateDistribution } from './banks/distribution-illustrations-v145'
import { summarizeDistribution } from './banks/distribution-resumes-v145'
import { addLogistiqueFalc } from './banks/theorie-falc-v146'
import { illustrateFalc } from './banks/falc-illustrations-v147'
import { completeLogistiqueDiagrams } from './banks/schemas-transversaux-v148'
import { postalDistributionAdditions, storageTransportAdditions, transportAndOperationsAdditions } from './banks/revue-pdf-600-800-v144'
import { logistiqueOperationsPhotoChoices } from './banks/qcm-photos-v148'
import { rewriteLogistiqueSummaries } from './theory-summary'
import { module804 as guidedDigital804 } from './banks/module-804-v004.generated.ts'
import { module805 as guidedDigital805 } from './banks/module-805-v004.generated.ts'
import { module806 as guidedDigital806 } from './banks/module-806-v004.generated.ts'
import { module807 as guidedDigital807 } from './banks/module-807-v004.generated.ts'
import { module808 as guidedDigital808 } from './banks/module-808-v004.generated.ts'
import { module809 as guidedDigital809 } from './banks/module-809-v004.generated.ts'
import { logistiquePhotoExercises } from './banks/questions-photo-v023'
import { logistiqueVisualExercises } from './banks/associations-photos-v031'
import { module306 as independentPalletPhotos306 } from './banks/module-306-v006.generated.ts'
import { module403 as independentStoragePhotos403 } from './banks/module-403-v007.generated.ts'
import { module404 as independentStoragePhotos404 } from './banks/module-404-v006.generated.ts'
import { logistiqueMathsWordingRules } from './banks/calculs-formulations-v026'
import { logistiqueCapacityWordingRules } from './banks/capacites-formulations-v029'
import { reviewLogistiqueSupplyChainWording } from './banks/chaine-formulations-v040'
import { reviewLogistiqueFoundationWording } from './banks/fondations-formulations-v028'
import { reviewLogistiqueMathsWording, reviewLogistiqueWording } from './banks/formulations-v025'
import { reviewLogistiqueObjectivesWording } from './banks/objectifs-formulations-v041'
import { reviewLogistiqueVerificationWording } from './banks/verification-formulations-v027'
import { reviewLogistiqueTransportDigitalWording } from './banks/transport-numerique-formulations-v038'
import { logistiqueHazardPictogramExercises } from './banks/pictogrammes-sgh-exercices-v039'
import { LOGISTIQUE_PLANS_3D_REVISION, logistiquePilotes3D } from './banks/pilotes-3d-v149'
import { LOGISTIQUE_PLANS_3D_MODULES_REVISION, logistiquePlans3DModules } from './banks/plans-3d-v150'
import type { LogistiquePair } from './matching'
import type { LogistiqueChoice } from './choices'
import type { LogistiqueExerciseTable } from './tables'
import type { LogistiqueVisualExercise } from './visual-exercises'
import type { LogistiqueGlossaryFigure, LogistiquePhotoPresentation, LogistiqueQuestionImage } from '@/math/types'
import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import { logistiqueTheoryOptionLabels, type LogistiqueDiploma, type LogistiqueTheoryOption } from './catalog'
import { logistiqueGlossaryFigures } from './glossary'
import type { LogistiqueWording } from './wording'
import type { LogistiqueAssessment } from './evaluation'

type ReferenceBlock = Exclude<GrammarTheoryBlock, { kind: 'page' }>

type UnitContent =
  | { kind: 'objectifs-apercu'; blocks: ReferenceBlock[] }
  | { kind: 'glossaire'; blocks: ReferenceBlock[]; illustrations?: Record<string, LogistiqueGlossaryFigure>; illustrationsVersioned?: true }
  | { kind: 'theorie'; falcLayout?: 'illustre' | 'bureautique'; blocks: ReferenceBlock[]; summaryBlocks?: ReferenceBlock[];
      falcBlocks?: Partial<Record<LogistiqueDiploma, ReferenceBlock[]>>;
      optionBlocks?: Partial<Record<LogistiqueTheoryOption, ReferenceBlock[]>> }
  | { kind: 'maths'; prompt: string; calculation: string; answer: string; theorySection?: string; table?: LogistiqueExerciseTable }
  | { kind: 'verification'; prompt: string; answer: string; options?: readonly string[]; theorySection?: string;
      gaps?: { answers: readonly string[]; distractors?: readonly string[] }; table?: LogistiqueExerciseTable;
      numberedAnswers?: readonly string[]; orderedAnswers?: boolean; responseLineCount?: number; shortAnswers?: true;
      numberedLinesPerAnswer?: 2 | 3;
      choice?: LogistiqueChoice; pairs?: readonly LogistiquePair[];
      photoTask?: { presentation: LogistiquePhotoPresentation; image: LogistiqueQuestionImage; lines: number; markers?: readonly number[] };
      visualExercise?: LogistiqueVisualExercise; variants?: LogistiqueVariants }
  | { kind: 'situation'; prompt: string; answer: string; theorySection?: string; table?: LogistiqueExerciseTable }

export type LogistiqueUnit = UnitContent & {
  id: string
  module: string
  revision: string
  approvedFor: readonly LogistiqueDiploma[]
  wording?: LogistiqueWording
  assessment?: LogistiqueAssessment & { points: number }
}

export type LogistiquePublication = {
  revision: string
  units: readonly LogistiqueUnit[]
}

const serviceClientPublication: LogistiquePublication = {
  revision: 'logistique-201-202-v001',
  units: [
    ...module100, ...module101, ...module102, ...module103, ...module104,
    ...module105, ...module106, ...module107, ...module108, ...module109,
    ...module110, ...module201, ...module202, ...module308, ...module613,
    ...module805, ...module902,
  ],
}
const revisedReferenceIds = new Set<string>(illustratedReferences.map(({ id }) => id))
const illustratedPublication: LogistiquePublication = {
  revision: 'logistique-references-v002',
  units: [...serviceClientPublication.units.filter(({ id }) => !revisedReferenceIds.has(id)), ...illustratedReferences],
}
const serviceOrganisationPublication: LogistiquePublication = {
  revision: 'logistique-203-204-v001',
  units: [...illustratedPublication.units, ...module203, ...module204],
}
const serviceCommunicationPublication: LogistiquePublication = {
  revision: 'logistique-205-206-v001',
  units: [...serviceOrganisationPublication.units, ...module205, ...module206],
}

const publication_207_208_209_v001: LogistiquePublication = {
  revision: 'logistique-207-208-209-v001',
  units: [...serviceCommunicationPublication.units, ...module207, ...module208, ...module209],
}

const publication_301_302_303_v001: LogistiquePublication = {
  revision: 'logistique-301-302-303-v001',
  units: [...publication_207_208_209_v001.units, ...module301, ...module302, ...module303],
}

const publication_304_305_306_307_309_310_311_312_v001: LogistiquePublication = {
  revision: 'logistique-304-305-306-307-309-310-311-312-v001',
  units: [...publication_301_302_303_v001.units, ...module304, ...module305, ...module306, ...module307, ...module309, ...module310, ...module311, ...module312],
}

const publication_401_402_403_404_405_406_407_408_409_410_v001: LogistiquePublication = {
  revision: 'logistique-401-402-403-404-405-406-407-408-409-410-v001',
  units: [...publication_304_305_306_307_309_310_311_312_v001.units, ...module401, ...module402, ...module403, ...module404, ...module405, ...module406, ...module407, ...module408, ...module409, ...module410],
}

const publication_501_502_503_504_505_506_v001: LogistiquePublication = {
  revision: 'logistique-501-502-503-504-505-506-v001',
  units: [...publication_401_402_403_404_405_406_407_408_409_410_v001.units, ...module501, ...module502, ...module503, ...module504, ...module505, ...module506],
}

const publication_601_602_603_604_605_606_v001: LogistiquePublication = {
  revision: 'logistique-601-602-603-604-605-606-v001',
  units: [...publication_501_502_503_504_505_506_v001.units, ...module601, ...module602, ...module603, ...module604, ...module605, ...module606],
}

const publication_607_608_609_610_611_612_v001: LogistiquePublication = {
  revision: 'logistique-607-608-609-610-611-612-v001',
  units: [...publication_601_602_603_604_605_606_v001.units, ...module607, ...module608, ...module609, ...module610, ...module611, ...module612],
}

const publication_614_615_616_v001: LogistiquePublication = {
  revision: 'logistique-614-615-616-v001',
  units: [...publication_607_608_609_610_611_612_v001.units, ...module614, ...module615, ...module616],
}

const publication_701_702_703_704_705_v001: LogistiquePublication = {
  revision: 'logistique-701-702-703-704-705-v001',
  units: [...publication_614_615_616_v001.units, ...module701, ...module702, ...module703, ...module704, ...module705],
}

const publication_801_802_803_804_v001: LogistiquePublication = {
  revision: 'logistique-801-802-803-804-v001',
  units: [...publication_701_702_703_704_705_v001.units, ...module801, ...module802, ...module803, ...module804],
}

const publication_806_807_808_809_v001: LogistiquePublication = {
  revision: 'logistique-806-807-808-809-v001',
  units: [...publication_801_802_803_804_v001.units, ...module806, ...module807, ...module808, ...module809],
}

/** Ajouter une publication après validation. Garder les versions utilisées par les recettes. */
const publication_901_v001: LogistiquePublication = {
  revision: 'logistique-901-v001',
  units: [...publication_806_807_808_809_v001.units, ...module901],
}
const photoTheories = [...theory101, ...theory306, ...theory407, ...theory409]
const photoTheoryIds = new Set<string>(photoTheories.map(({ id }) => id))
const firstPhotoPublication: LogistiquePublication = {
  revision: 'logistique-theories-101-306-407-409-v002',
  units: [...publication_901_v001.units.filter(({ id }) => !photoTheoryIds.has(id)), ...photoTheories],
}
const remainingFoundationTheories = [
  ...theory100, ...theory102, ...theory103, ...theory104, ...theory105, ...theory106,
  ...theory107, ...theory108, ...theory109, ...theory110,
]
const foundationTheoryIds = new Set<string>(remainingFoundationTheories.map(({ id }) => id))
const foundationPhotoPublication: LogistiquePublication = {
  revision: 'logistique-theories-fondations-v002',
  units: [...firstPhotoPublication.units.filter(({ id }) => !foundationTheoryIds.has(id)), ...remainingFoundationTheories],
}
const serviceTheories = [
  ...theory201, ...theory202, ...theory203, ...theory204, ...theory205,
  ...theory206, ...theory207, ...theory208, ...theory209,
]
const serviceTheoryIds = new Set<string>(serviceTheories.map(({ id }) => id))

const publication_service_client_v002: LogistiquePublication = {
  revision: 'logistique-theories-service-client-v002',
  units: [...foundationPhotoPublication.units.filter(({ id }) => !serviceTheoryIds.has(id)), ...serviceTheories],
}
const theories_approvisionnement = [
  ...theory301, ...theory302, ...theory303, ...theory304, ...theory305, ...theory307,
  ...theory308, ...theory309, ...theory310, ...theory311, ...theory312,
]
const theoryIds_approvisionnement = new Set<string>(theories_approvisionnement.map(({ id }) => id))

const publication_approvisionnement_v002: LogistiquePublication = {
  revision: 'logistique-theories-approvisionnement-v002',
  units: [...publication_service_client_v002.units.filter(({ id }) => !theoryIds_approvisionnement.has(id)), ...theories_approvisionnement],
}
const theories_stockage = [
  ...theory401, ...theory402, ...theory403, ...theory404, ...theory405, ...theory406,
  ...theory408, ...theory410,
]
const theoryIds_stockage = new Set<string>(theories_stockage.map(({ id }) => id))

const publication_stockage_v002: LogistiquePublication = {
  revision: 'logistique-theories-stockage-v002',
  units: [...publication_approvisionnement_v002.units.filter(({ id }) => !theoryIds_stockage.has(id)), ...theories_stockage],
}
const theories_production = [
  ...theory501, ...theory502, ...theory503, ...theory504, ...theory505, ...theory506,
]
const theoryIds_production = new Set<string>(theories_production.map(({ id }) => id))

const publication_production_v002: LogistiquePublication = {
  revision: 'logistique-theories-production-v002',
  units: [...publication_stockage_v002.units.filter(({ id }) => !theoryIds_production.has(id)), ...theories_production],
}
const theories_distribution = [
  ...theory601, ...theory602, ...theory603, ...theory604, ...theory605, ...theory606,
  ...theory607, ...theory608, ...theory609, ...theory610, ...theory611, ...theory612,
  ...theory613, ...theory614, ...theory615, ...theory616,
]
const theoryIds_distribution = new Set<string>(theories_distribution.map(({ id }) => id))

const publication_distribution_v002: LogistiquePublication = {
  revision: 'logistique-theories-distribution-v002',
  units: [...publication_production_v002.units.filter(({ id }) => !theoryIds_distribution.has(id)), ...theories_distribution],
}
const theories_fico = [
  ...theory701, ...theory702, ...theory703, ...theory704, ...theory705,
]
const theoryIds_fico = new Set<string>(theories_fico.map(({ id }) => id))

const publication_fico_v002: LogistiquePublication = {
  revision: 'logistique-theories-fico-v002',
  units: [...publication_distribution_v002.units.filter(({ id }) => !theoryIds_fico.has(id)), ...theories_fico],
}
const theories_ict = [
  ...theory801, ...theory802, ...theory803, ...theory804, ...theory805, ...theory806,
  ...theory807, ...theory808, ...theory809,
]
const theoryIds_ict = new Set<string>(theories_ict.map(({ id }) => id))

const publication_ict_v002: LogistiquePublication = {
  revision: 'logistique-theories-ict-v002',
  units: [...publication_fico_v002.units.filter(({ id }) => !theoryIds_ict.has(id)), ...theories_ict],
}
const theories_projets = [
  ...theory901, ...theory902,
]
const theoryIds_projets = new Set<string>(theories_projets.map(({ id }) => id))

const publication_projets_v002: LogistiquePublication = {
  revision: 'logistique-theories-projets-v002',
  units: [...publication_ict_v002.units.filter(({ id }) => !theoryIds_projets.has(id)), ...theories_projets],
}

const foundationExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-fondations-v003',
  units: [...publication_projets_v002.units, ...foundationExercises],
}

const serviceClientExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-service-client-v003',
  units: [...foundationExercisePublication.units, ...serviceClientExercises],
}

function reviewedIllustrationPublication(previous: LogistiquePublication, revision: string, theories: readonly LogistiqueUnit[]): LogistiquePublication {
  const reviewedIds = new Set(theories.map(({ id }) => id))
  return { revision, units: [...previous.units.filter(({ id }) => !reviewedIds.has(id)), ...theories] }
}

const historyIllustrationPublication: LogistiquePublication = {
  revision: 'logistique-theorie-101-v003',
  units: [
    ...serviceClientExercisePublication.units.filter((unit) => unit.kind !== 'theorie' || unit.module !== '101'),
    ...illustratedHistory,
  ],
}

const foundationsAndServiceIllustrations = reviewedIllustrationPublication(historyIllustrationPublication, 'logistique-illustrations-fondations-service-v003', [
  ...reviewed100, ...reviewed102, ...reviewed103, ...reviewed104, ...reviewed105, ...reviewed106,
  ...reviewed107, ...reviewed108, ...reviewed109, ...reviewed110, ...reviewed201, ...reviewed202,
  ...reviewed203, ...reviewed204, ...reviewed205, ...reviewed206, ...reviewed207, ...reviewed208,
  ...reviewed209,
])

const procurementAndStorageIllustrations = reviewedIllustrationPublication(foundationsAndServiceIllustrations, 'logistique-illustrations-approvisionnement-stockage-v003', [
  ...reviewed301, ...reviewed302, ...reviewed303, ...reviewed304, ...reviewed305, ...reviewed306,
  ...reviewed307, ...reviewed308, ...reviewed309, ...reviewed310, ...reviewed311, ...reviewed312,
  ...reviewed401, ...reviewed402, ...reviewed403, ...reviewed404, ...reviewed405, ...reviewed406,
  ...reviewed407, ...reviewed408, ...reviewed409, ...reviewed410,
])

const productionAndDistributionIllustrations = reviewedIllustrationPublication(procurementAndStorageIllustrations, 'logistique-illustrations-production-distribution-v003', [
  ...reviewed501, ...reviewed502, ...reviewed503, ...reviewed504, ...reviewed505, ...reviewed506,
  ...reviewed601, ...reviewed602, ...reviewed603, ...reviewed604, ...reviewed605, ...reviewed606,
  ...reviewed607, ...reviewed608, ...reviewed609, ...reviewed610, ...reviewed611, ...reviewed612,
  ...reviewed613, ...reviewed614, ...reviewed615, ...reviewed616,
])

const financeDigitalAndProjectsIllustrations = reviewedIllustrationPublication(productionAndDistributionIllustrations, 'logistique-illustrations-fico-ict-projets-v003', [
  ...reviewed701, ...reviewed702, ...reviewed703, ...reviewed704, ...reviewed705, ...reviewed801,
  ...reviewed802, ...reviewed803, ...reviewed804, ...reviewed805, ...reviewed806, ...reviewed807,
  ...reviewed808, ...reviewed809, ...reviewed901, ...reviewed902,
])

const reviewedMathsById = new Map<string, (typeof foundationAndServiceMathReview)[number]>(
  foundationAndServiceMathReview.map((exercise) => [exercise.id, exercise]),
)
const foundationsAndServiceMathPublication: LogistiquePublication = {
  revision: 'logistique-maths-fondations-service-v004',
  units: financeDigitalAndProjectsIllustrations.units.map((unit) => {
    const review = reviewedMathsById.get(unit.id)
    return review && unit.kind === 'maths' ? { ...unit, ...review, revision: 'relecture-maths-v004' } : unit
  }),
}

const procurementExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-approvisionnement-v004',
  units: [...foundationsAndServiceMathPublication.units, ...procurementExercises],
}

const storageExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-stockage-v005',
  units: [...procurementExercisePublication.units, ...dossierExercises400],
}

const productionExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-production-v005',
  units: [...storageExercisePublication.units, ...dossierExercises500],
}

const distributionExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-distribution-v005',
  units: [...productionExercisePublication.units, ...dossierExercises600],
}

const financialExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-finance-v005',
  units: [...distributionExercisePublication.units, ...dossierExercises700],
}

const informatiqueExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-informatique-v005',
  units: [...financialExercisePublication.units, ...dossierExercises800],
}

const projectsExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-projets-v005',
  units: [...informatiqueExercisePublication.units, ...dossierExercises900],
}

const foundationsExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-foundations-maths-v005',
  units: [...projectsExercisePublication.units, ...dossierExercises100],
}

const customerServiceExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-service-client-v005',
  units: [...foundationsExercisePublication.units, ...dossierExercises200],
}

const procurementTargetsExercisePublication: LogistiquePublication = {
  revision: 'logistique-exercices-approvisionnement-complet-v005',
  units: [...customerServiceExercisePublication.units, ...dossierExercises300],
}

const palletSupportsTheoryPublication: LogistiquePublication = {
  revision: 'logistique-theorie-306-v004',
  units: procurementTargetsExercisePublication.units.map((unit) =>
    unit.id === illustrated306[0].id ? illustrated306[0] : unit),
}

function extendGlossary(unit: LogistiqueUnit, terms?: readonly (readonly [string, string])[]): LogistiqueUnit {
  if (unit.kind !== 'glossaire' || !terms) return unit
  const additions = terms.map(([term, definition]) => ({
    kind: 'paragraph' as const,
    text: `{g}${term}{/g} — ${definition}`,
  }))
  return {
    ...unit,
    revision: `${unit.module}-glossaire-v002`,
    blocks: [...unit.blocks, ...additions].sort((a, b) =>
      a.kind === 'paragraph' && b.kind === 'paragraph' ? a.text.localeCompare(b.text, 'fr-CH') : 0),
  }
}

const supportsGlossariesPublication: LogistiquePublication = {
  revision: 'logistique-glossaires-supports-manutention-v002',
  units: palletSupportsTheoryPublication.units.map((unit) => extendGlossary(unit, supportsGlossaryAdditions[unit.module])),
}

const gapExercisesPublication: LogistiquePublication = {
  revision: 'logistique-textes-a-trous-v006',
  units: [...supportsGlossariesPublication.units, ...logistiqueGapExercises],
}

const illustratedGlossariesPublication: LogistiquePublication = {
  revision: 'logistique-glossaires-illustres-v003',
  units: illustrateLogistiqueGlossaries(gapExercisesPublication.units),
}

const tableExercisesPublication: LogistiquePublication = {
  revision: 'logistique-tableaux-v007',
  units: [...illustratedGlossariesPublication.units, ...logistiqueTableExercises],
}

const palletAndStorageCourses = new Map([palletTypes306[0], storageTypes403[0], storageTypes404[0]]
  .map((unit): [string, LogistiqueUnit] => [unit.id, unit]))
const palletAndStoragePublication: LogistiquePublication = {
  revision: 'logistique-palettes-et-stockage-v005',
  units: illustrateLogistiqueGlossaries(tableExercisesPublication.units.map((unit) =>
    palletAndStorageCourses.get(unit.id) ?? extendGlossary(unit, palletAndStorageTerms[unit.module])),
  palletAndStorageFigures, 'v004'),
}

const acquisitionExercisesPublication: LogistiquePublication = {
  revision: 'logistique-exercices-acquis-v008',
  units: [...palletAndStoragePublication.units, ...logistiqueAcquisitionExercises(palletAndStoragePublication.units)],
}

const storageArrangementCourses = new Map([storageArrangements403[0], storageArrangements408[0]]
  .map((unit): [string, LogistiqueUnit] => [unit.id, unit]))
const storageArrangementsPublication: LogistiquePublication = {
  revision: 'logistique-implantations-stockage-v006',
  units: illustrateLogistiqueGlossaries(acquisitionExercisesPublication.units.map((unit) =>
    storageArrangementCourses.get(unit.id) ?? extendGlossary(unit, storageArrangementTerms[unit.module])),
  storageArrangementFigures, 'v005'),
}

const glossaryTablesPublication: LogistiquePublication = {
  revision: 'logistique-glossaires-tableaux-v006',
  units: storageArrangementsPublication.units.map((unit) => unit.kind === 'glossaire' ? {
    ...unit,
    revision: `${unit.module}-glossaire-illustre-v006`,
    illustrations: logistiqueGlossaryFigures[unit.module],
    illustrationsVersioned: true,
  } : unit),
}

const historyMapsPublication = reviewedIllustrationPublication(glossaryTablesPublication,
  'logistique-theorie-101-v004', historyMaps)

const illustratedObjectivesPublication = reviewedIllustrationPublication(historyMapsPublication,
  'logistique-theorie-103-v004', illustratedObjectives)

const responseExercisesPublication: LogistiquePublication = {
  revision: 'logistique-reponses-v009',
  units: [...illustratedObjectivesPublication.units, ...logistiqueResponseExercises, ...logistiqueStructuredExercises],
}
const choiceExercisesPublication: LogistiquePublication = {
  revision: 'logistique-choix-v011', units: [...responseExercisesPublication.units, ...logistiqueChoiceExercises],
}
const documentExercisesPublication: LogistiquePublication = {
  revision: 'logistique-documents-v012', units: [...choiceExercisesPublication.units, ...logistiqueDocumentExercises],
}
const matchingExercisesPublication: LogistiquePublication = {
  revision: 'logistique-associations-v013', units: [...documentExercisesPublication.units, ...logistiqueMatchingExercises],
}
const complementaryFormatsPublication: LogistiquePublication = {
  revision: 'logistique-complementaires-v015', units: [...matchingExercisesPublication.units, ...logistiqueComplementaryFormats],
}
const mixedCasesPublication: LogistiquePublication = {
  revision: 'logistique-cas-mixtes-v016', units: [...complementaryFormatsPublication.units, ...logistiqueMixedCases],
}
const processExercisesPublication: LogistiquePublication = {
  revision: 'logistique-processus-v017', units: [...mixedCasesPublication.units, ...logistiqueProcessExercises],
}
const chartExercisesPublication: LogistiquePublication = {
  revision: 'logistique-graphiques-v018', units: [...processExercisesPublication.units, ...logistiqueChartExercises],
}
const applicationExercisesPublication: LogistiquePublication = {
  revision: 'logistique-applications-v019', units: [...chartExercisesPublication.units, ...logistiqueApplicationExercises],
}
const illustratedStockagePublication = reviewedIllustrationPublication(applicationExercisesPublication,
  'logistique-stockage-illustre-v020', [...photoSafety405, ...photoAllocation406, ...photoWarehouse408])
const illustratedProductionPublication = reviewedIllustrationPublication(illustratedStockagePublication,
  'logistique-production-illustree-v021', [...photoProduction503, ...photoProduction504])
const illustratedDistributionPublication = reviewedIllustrationPublication(illustratedProductionPublication,
  'logistique-distribution-illustree-v022', [...photoDistribution601, ...photoDistribution602, ...photoDistribution603])
const photoExercisesPublication: LogistiquePublication = {
  revision: 'logistique-questions-photo-v023', units: [...illustratedDistributionPublication.units, ...logistiquePhotoExercises],
}
const independentSupportPhotosPublication = reviewedIllustrationPublication(photoExercisesPublication,
  'logistique-supports-4-3-v024', [...independentPalletPhotos306, ...independentStoragePhotos403, ...independentStoragePhotos404])
const clearWordingPublication: LogistiquePublication = {
  revision: 'logistique-formulations-v025', units: reviewLogistiqueWording(independentSupportPhotosPublication.units),
}
const clearMathsWordingPublication: LogistiquePublication = {
  revision: 'logistique-calculs-formulations-v026',
  units: reviewLogistiqueMathsWording(clearWordingPublication.units, logistiqueMathsWordingRules),
}
const clearVerificationWordingPublication: LogistiquePublication = {
  revision: 'logistique-verification-formulations-v027',
  units: reviewLogistiqueVerificationWording(clearMathsWordingPublication.units),
}
const clearFoundationWordingPublication: LogistiquePublication = {
  revision: 'logistique-fondations-formulations-v028',
  units: reviewLogistiqueFoundationWording(clearVerificationWordingPublication.units),
}
const clearCapacityWordingPublication: LogistiquePublication = {
  revision: 'logistique-capacites-formulations-v029',
  units: reviewLogistiqueMathsWording(clearFoundationWordingPublication.units, logistiqueCapacityWordingRules),
}
const distributionChannelsPublication = reviewedIllustrationPublication(clearCapacityWordingPublication,
  'logistique-canaux-illustres-v030', photoDistribution604)
const visualExercisesPublication: LogistiquePublication = {
  revision: 'logistique-associations-photos-v031', units: [...distributionChannelsPublication.units, ...logistiqueVisualExercises],
}
const postalIllustrationsPublication = reviewedIllustrationPublication(visualExercisesPublication,
  'logistique-envoi-postal-illustre-v032', photoDistribution605)
const illustratedHazardsPublication = reviewedIllustrationPublication(postalIllustrationsPublication,
  'logistique-pictogrammes-sgh-v033', [...hazardPictograms105, ...hazardPictograms405])
const guidedDigitalPublication = reviewedIllustrationPublication(illustratedHazardsPublication,
  'logistique-guide-numerique-v034', [
    ...guidedDigital804, ...guidedDigital805, ...guidedDigital806, ...guidedDigital807, ...guidedDigital808, ...guidedDigital809,
  ])
const illustratedRoadTransportPublication = reviewedIllustrationPublication(guidedDigitalPublication,
  'logistique-transport-routier-illustre-v035', photoDistribution606)
const illustratedRailTransportPublication = reviewedIllustrationPublication(illustratedRoadTransportPublication,
  'logistique-transport-ferroviaire-illustre-v037', photoDistribution607)
const clearTransportDigitalWordingPublication: LogistiquePublication = {
  revision: 'logistique-transport-numerique-formulations-v038',
  units: reviewLogistiqueTransportDigitalWording(illustratedRailTransportPublication.units),
}
const hazardPictogramExercisesPublication: LogistiquePublication = {
  revision: 'logistique-exercices-sgh-v039',
  units: [...clearTransportDigitalWordingPublication.units, ...logistiqueHazardPictogramExercises],
}

const clearSupplyChainWordingPublication: LogistiquePublication = {
  revision: 'logistique-chaine-formulations-v040',
  units: reviewLogistiqueSupplyChainWording(hazardPictogramExercisesPublication.units),
}

const clearObjectivesWordingPublication: LogistiquePublication = {
  revision: 'logistique-objectifs-formulations-v041',
  units: reviewLogistiqueObjectivesWording(clearSupplyChainWordingPublication.units),
}

const illustratedGoodsPublication = reviewedIllustrationPublication(clearObjectivesWordingPublication,
  'logistique-marchandises-illustrees-v042', illustratedGoods)

const illustratedWarehouseSafetyPublication = reviewedIllustrationPublication(illustratedGoodsPublication,
  'logistique-dangers-entrepot-illustres-v043', illustratedWarehouseSafety)

const illustratedWarehouseOrganisationPublication = reviewedIllustrationPublication(illustratedWarehouseSafetyPublication,
  'logistique-organisation-entrepot-illustree-v044', illustratedWarehouseOrganisation)

const clearProcessWordingPublication: LogistiquePublication = {
  revision: 'logistique-flux-formulations-v045',
  units: reviewLogistiqueProcessWording(illustratedWarehouseOrganisationPublication.units),
}

const illustratedAirTransportPublication: LogistiquePublication = {
  revision: 'logistique-fret-aerien-illustre-v046',
  units: clearProcessWordingPublication.units.map((unit) => {
    if (unit.module !== '608') return unit
    if (unit.kind === 'theorie') return illustratedAirTransport
    if (unit.kind === 'glossaire') return illustrateAirTransportGlossary(unit)
    return unit
  }),
}

const photoChoicesPublication: LogistiquePublication = {
  revision: 'logistique-qcm-photos-v047',
  units: [...illustratedAirTransportPublication.units, ...logistiquePhotoChoices],
}

const clearMeasurementsWordingPublication: LogistiquePublication = {
  revision: 'logistique-mesures-formulations-v048',
  units: reviewLogistiqueMeasurementsWording(photoChoicesPublication.units),
}

const illustratedNavigationPublication: LogistiquePublication = {
  revision: 'logistique-navigation-illustree-v049',
  units: clearMeasurementsWordingPublication.units.map((unit) => {
    if (unit.module !== '609') return unit
    if (unit.kind === 'theorie') return illustratedNavigation
    if (unit.kind === 'glossaire') return illustrateNavigationGlossary(unit)
    return unit
  }),
}

const sharedGlossaryPhotosPublication: LogistiquePublication = {
  revision: 'logistique-glossaires-photos-partagees-v050',
  units: shareLogistiqueGlossaryPhotos(illustratedNavigationPublication.units),
}

const illustratedCombinedTransportPublication: LogistiquePublication = {
  revision: 'logistique-transport-combine-illustre-v051',
  units: sharedGlossaryPhotosPublication.units.map((unit) => {
    if (unit.module !== '610') return unit
    if (unit.kind === 'theorie') return illustratedCombinedTransport
    if (unit.kind === 'glossaire') return illustrateCombinedTransportGlossary(unit)
    return unit
  }),
}

const illustratedPreparationAndRoutePublication: LogistiquePublication = {
  revision: 'logistique-preparation-tournees-illustrees-v052',
  units: illustrateLogistiqueModules(illustratedCombinedTransportPublication.units, preparationAndRoutePhotos),
}

const illustratedServiceAndDepositPublication: LogistiquePublication = {
  revision: 'logistique-service-depots-illustres-v053',
  units: illustrateLogistiqueModules(illustratedPreparationAndRoutePublication.units, serviceAndDepositPhotos),
}

const illustratedSortingAndDistributionPublication: LogistiquePublication = {
  revision: 'logistique-tri-distribution-illustres-v054',
  units: illustrateLogistiqueModules(illustratedServiceAndDepositPublication.units, sortingAndDistributionPhotos),
}

const illustratedDistributionListsPublication: LogistiquePublication = {
  revision: 'logistique-distribution-tableaux-illustres-v055',
  units: illustrateLogistiqueDistributionLists(illustratedSortingAndDistributionPublication.units),
}

const illustratedInventoryPublication: LogistiquePublication = {
  revision: 'logistique-inventaire-illustre-v056',
  units: illustrateLogistiqueModules(illustratedDistributionListsPublication.units, inventoryPhotos),
}

const illustratedCostsAndPersonnelPublication: LogistiquePublication = {
  revision: 'logistique-couts-personnel-illustres-v057',
  units: illustrateLogistiqueModules(illustratedInventoryPublication.units, costsAndPersonnelPhotos),
}

const illustratedIndicatorsAndProfitabilityPublication: LogistiquePublication = {
  revision: 'logistique-indicateurs-rentabilite-illustres-v058',
  units: illustrateLogistiqueModules(illustratedCostsAndPersonnelPublication.units, indicatorsAndProfitabilityPhotos),
}

const illustratedInventoryAndFinanceListsPublication: LogistiquePublication = {
  revision: 'logistique-inventaire-finances-tableaux-v059',
  units: illustrateLogistiqueInventoryAndFinanceLists(illustratedIndicatorsAndProfitabilityPublication.units),
}

const clearInventoryAndFinanceWordingPublication: LogistiquePublication = {
  revision: 'logistique-inventaire-finances-formulations-v060',
  units: reviewLogistiqueInventoryAndFinanceWording(illustratedInventoryAndFinanceListsPublication.units),
}

const illustratedIdentificationPublication: LogistiquePublication = {
  revision: 'logistique-identification-exemples-v061',
  units: illustrateLogistiqueModules(clearInventoryAndFinanceWordingPublication.units, identificationExamples),
}

const illustratedDigitalWorkPublication: LogistiquePublication = {
  revision: 'logistique-transport-outils-numeriques-illustres-v062',
  units: illustrateLogistiqueModules(illustratedIdentificationPublication.units, digitalWorkPhotos),
}

const illustratedOfficeExamplesPublication: LogistiquePublication = {
  revision: 'logistique-bureautique-exemples-v063',
  units: illustrateLogistiqueModules(illustratedDigitalWorkPublication.units, [
    ...documentAndSpreadsheetExamples,
    ...presentationAndNotebookExamples,
  ]),
}

const illustratedComputingListsPublication: LogistiquePublication = {
  revision: 'logistique-informatique-tableaux-v064',
  units: illustrateLogistiqueComputingLists(illustratedOfficeExamplesPublication.units),
}

const clearComputingWordingPublication: LogistiquePublication = {
  revision: 'logistique-informatique-formulations-v065',
  units: reviewLogistiqueComputingWording(illustratedComputingListsPublication.units),
}

const clearProjectWordingPublication: LogistiquePublication = {
  revision: 'logistique-projets-formulations-v066',
  units: reviewLogistiqueProjectWording(clearComputingWordingPublication.units),
}

const illustratedProjectsPublication: LogistiquePublication = {
  revision: 'logistique-projets-illustres-v067',
  units: illustrateLogistiqueProjects(clearProjectWordingPublication.units),
}

const illustratedFoundationListsPublication: LogistiquePublication = {
  revision: 'logistique-fondations-tableaux-v068',
  units: illustrateLogistiqueLists(illustratedProjectsPublication.units, foundationListIllustrations, 'v068'),
}

const illustratedServiceListsPublication: LogistiquePublication = {
  revision: 'logistique-service-client-tableaux-v069',
  units: illustrateLogistiqueLists(illustratedFoundationListsPublication.units, serviceListIllustrations, 'v069'),
}

const illustratedProcurementListsPublication: LogistiquePublication = {
  revision: 'logistique-approvisionnement-tableaux-v070',
  units: illustrateLogistiqueLists(illustratedServiceListsPublication.units, procurementListIllustrations, 'v070'),
}

const illustratedStorageListsPublication: LogistiquePublication = {
  revision: 'logistique-stockage-tableaux-v071',
  units: illustrateLogistiqueLists(illustratedProcurementListsPublication.units, storageListIllustrations, 'v071'),
}

const clearGoodsWordingPublication: LogistiquePublication = {
  revision: 'logistique-marchandises-formulations-v072',
  units: reviewLogistiquePrompts(illustratedStorageListsPublication.units, goodsPromptReview),
}

const clearWasteWordingPublication: LogistiquePublication = {
  revision: 'logistique-dechets-formulations-v073',
  units: reviewLogistiquePrompts(clearGoodsWordingPublication.units, wastePromptReview),
}

const clearEnvironmentDataStockWordingPublication: LogistiquePublication = {
  revision: 'logistique-environnement-donnees-stocks-formulations-v074',
  units: reviewLogistiquePrompts(clearWasteWordingPublication.units, environmentDataStockPromptReview),
}

const clearRelationTeamWordingPublication: LogistiquePublication = {
  revision: 'logistique-relation-equipe-formulations-v075',
  units: reviewLogistiquePrompts(clearEnvironmentDataStockWordingPublication.units, relationTeamPromptReview),
}

const clearMarketCommunicationWordingPublication: LogistiquePublication = {
  revision: 'logistique-marche-marketing-communication-formulations-v076',
  units: reviewLogistiquePrompts(clearRelationTeamWordingPublication.units, marketCommunicationPromptReview),
}

const clearSalesSupportWordingPublication: LogistiquePublication = {
  revision: 'logistique-avant-vente-vente-sav-formulations-v077',
  units: reviewLogistiquePrompts(clearMarketCommunicationWordingPublication.units, salesSupportPromptReview, salesSupportQuestionReview),
}

const illustratedFoundationChaptersPublication: LogistiquePublication = {
  revision: 'logistique-fondations-chapitres-illustres-v078',
  units: illustrateFoundationChapters(clearSalesSupportWordingPublication.units),
}

const ancienneBanquePublication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v079',
  units: [...illustratedFoundationChaptersPublication.units, ...ancienneBanqueQuestions, ...ancienneBanqueCas],
}

const ancienneBanqueV080Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v080',
  units: [
    ...ancienneBanquePublication.units,
    ...ancienneBanqueMesures, ...ancienneBanqueSupports, ...ancienneBanqueManutention,
    ...ancienneBanqueIdentification, ...ancienneBanqueConservation, ancienneBanqueAppel,
  ],
}

const ancienneBanqueV081Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v081',
  units: [
    ...ancienneBanqueV080Publication.units,
    ...ancienneBanqueMarchandisesV081, ...ancienneBanqueStockageV081, ancienneBanqueFormationV081,
  ],
}

const ancienneBanqueV082Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v082',
  units: [...ancienneBanqueV081Publication.units, ...ancienneBanqueSitesV082, ...ancienneBanqueRayonnagesV082],
}

const ancienneBanqueV083Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v083',
  units: [...ancienneBanqueV082Publication.units, ...ancienneBanqueFluxV083, ancienneBanqueFicheDeStockV083],
}

const ancienneBanqueV084Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v084',
  units: [...ancienneBanqueV083Publication.units, ...ancienneBanqueFluxV084, ancienneBanqueLedgerV084, ...ancienneBanqueInventaireV084],
}

const ancienneBanqueV085Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v085',
  units: [...ancienneBanqueV084Publication.units, ...ancienneBanquePreparationV085, ...ancienneBanqueDistributionV085],
}

const ancienneBanqueV086Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v086',
  units: [...ancienneBanqueV085Publication.units, ...ancienneBanqueCommerceV086, ...ancienneBanquePostaleV086, ancienneBanqueTourneesV086],
}

const ancienneBanqueV087Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v087',
  units: [...ancienneBanqueV086Publication.units, ancienneBanqueVaseV087, ...ancienneBanqueEmballageV087],
}

const ancienneBanqueV088Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v088',
  units: [...ancienneBanqueV087Publication.units, ...ancienneBanqueEmballageV088],
}

const theorieBacs602 = photoDistribution602.map((unit): Extract<LogistiqueUnit, { kind: 'theorie' }> => ({
  ...unit, revision: '602-v005',
  blocks: unit.blocks.map((block) => block.kind === 'paragraph' && block.text.startsWith('{g}Restrictions plastique')
    ? { ...block, text: '{g}Bacs en plastique :{/g} vérifiez la compatibilité du fond avec le convoyeur. Pour un contact avec des aliments, vérifiez l’aptitude et les conditions d’utilisation du bac. La ventilation dépend du produit et du trajet. Contrôlez les retours des bacs réutilisables.' }
    : block),
}))

const ancienneBanqueV089Publication = reviewedIllustrationPublication(ancienneBanqueV088Publication, 'logistique-ancienne-banque-v089', [
  ...theorieBacs602, ...ancienneBanqueContenantsV089, ancienneBanqueDispoboxV089,
])

const theorieMarquages602 = theorieBacs602.map((unit): LogistiqueUnit => ({
  ...unit, revision: '602-v006',
  blocks: unit.blocks.map((block) => block.kind === 'paragraph' && block.text.startsWith('Symboles de sensibilité')
    ? { ...block, text: 'La norme {g}ISO 780:2015{/g} décrit les symboles de manutention et de stockage des colis de distribution. {g}DIN EN ISO 780{/g} est la référence de son adoption allemande.' }
    : block),
}))

const ancienneBanqueV090Publication = reviewedIllustrationPublication(ancienneBanqueV089Publication, 'logistique-ancienne-banque-v090', [
  ...theorieMarquages602, ...ancienneBanqueMarquagesV090,
])

const ancienneBanqueV091Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v091',
  units: [...ancienneBanqueV090Publication.units, ancienneBanqueCasFerroviaireV091],
}

const ancienneBanqueV093Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v093',
  units: [...ancienneBanqueV091Publication.units, ancienneBanqueCasProduitsFraisV093],
}

const ancienneBanqueV094Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v094',
  units: [...ancienneBanqueV093Publication.units, ancienneBanqueCasAutomobileV094],
}

const ancienneBanqueV095Publication = reviewedIllustrationPublication(ancienneBanqueV094Publication, 'logistique-ancienne-banque-v095', [
  ...ancienneBanquePrestationsPostalesV095, restitutionSixBV095,
])

const ancienneBanqueV096Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v096',
  units: ancienneBanqueV095Publication.units.map((unit) =>
    casAvecEspacesDeReponseV096.find(({ id }) => id === unit.id) ?? unit),
}

const ancienneBanqueV097Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v097',
  units: [...ancienneBanqueV096Publication.units, ...ancienneBanqueAdressagePostalV097],
}

const ancienneBanqueV098Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v098',
  units: [...ancienneBanqueV097Publication.units, ...casPostauxV098, ...distributionPostaleV098,
    ...transportsTerrestresV098, carteDouaniereV098, casTraficCombineV098, ...navigationEtAirV098],
}

const ancienneBanqueV099Publication = reviewedIllustrationPublication(ancienneBanqueV098Publication, 'logistique-ancienne-banque-v099', [
  ...visuelsHistoriquesV099(ancienneBanqueV098Publication.units), ...interfacesV099, casPortV099, casPalettesV099, ...cerclageV099, casCamionV099, ...forcesV099, casDomainesV099, ...fondementsV099,
])

const ancienneBanqueV100Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v100',
  units: [...ancienneBanqueV099Publication.units, ...fondementsV100, ...qualiteV100, ...serviceV100,
    ...communicationV100, ...marcheV100, casCaroV100, casTeleviseurV100, casControleLotsV100, casChaisesV100, casVasesV100],
}

const ancienneBanqueV101Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v101',
  units: [...ancienneBanqueV100Publication.units, ...marcheV101, ...venteV101, ...etudeMarcheV101, ...publicitesV101,
    ...productionV101, casLettreV101, casIntentionsV101, casMeubleV101, casPainV101, casRepasV101, casSilosV101],
}

const clearProcurementWordingPublication: LogistiquePublication = {
  revision: 'logistique-approvisionnement-formulations-v102',
  units: reviewLogistiquePrompts(ancienneBanqueV101Publication.units, procurementPromptReview, procurementQuestionReview),
}

const clearStorageWordingPublication: LogistiquePublication = {
  revision: 'logistique-stockage-formulations-v103',
  units: reviewLogistiquePrompts(clearProcurementWordingPublication.units, storagePromptReview, storageQuestionReview),
}

const clearProductionWordingPublication: LogistiquePublication = {
  revision: 'logistique-production-formulations-v104',
  units: reviewLogistiquePrompts(clearStorageWordingPublication.units, productionPromptReview, productionQuestionReview),
}

const clearDistributionWordingPublication: LogistiquePublication = {
  revision: 'logistique-distribution-formulations-v105',
  units: reviewLogistiquePrompts(clearProductionWordingPublication.units, distributionPromptReview, distributionQuestionReview),
}

const illustratedChapters100To400Publication: LogistiquePublication = {
  revision: 'logistique-chapitres-100-400-illustres-v106',
  units: illustrateLogistiqueChapters(clearDistributionWordingPublication.units, chapters100To400, 'v106'),
}

const illustratedChapters500To900Publication: LogistiquePublication = {
  revision: 'logistique-chapitres-500-900-illustres-v107',
  units: illustrateLogistiqueChapters(illustratedChapters100To400Publication.units, chapters500To900, 'v107'),
}

const ancienneBanqueV108Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v108',
  units: [...illustratedChapters500To900Publication.units, ...productionV108],
}

const ancienneBanqueV109Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v109',
  units: [...evaluerEquivalencesHistoriques(ancienneBanqueV108Publication.units), ...historiqueV109],
}

const ancienneBanqueV110Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v110',
  units: [...evaluerVenteHistorique(ancienneBanqueV109Publication.units), ...historiqueV110],
}

const ancienneBanqueV111Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v111',
  units: [...corrigerEmpilagesHistoriques(ancienneBanqueV110Publication.units), ...historiqueV111],
}

const ancienneBanqueV112Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v112',
  units: [...ancienneBanqueV111Publication.units, ...historiqueV112],
}

const ancienneBanqueV113Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v113',
  units: [...ancienneBanqueV112Publication.units, ...historiqueV113],
}

const entrainementsReceptionProductionV114Publication: LogistiquePublication = {
  revision: 'logistique-entrainements-reception-production-v114',
  units: [...ancienneBanqueV113Publication.units, ...entrainementsReceptionProductionV114],
}

const photoChoicesV115Publication: LogistiquePublication = {
  revision: 'logistique-qcm-photos-v115',
  units: [...entrainementsReceptionProductionV114Publication.units, ...logistiqueSupportAndStoragePhotoChoices],
}

// Ces adaptations sont reprises avec le PDF d’origine et, pour les cas, dans leur trame commune.
const referencesReprisesV116 = new Set([
  119, 122, 124, 975, 981, 984, 986, 2432, 2434, 2435, 2440, 2443, 2458,
  2463, 2464, 2486, 2491, 2522, 2530, 2579,
])
const ancienneBanqueV116Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v116',
  units: [
    ...photoChoicesV115Publication.units.filter(({ id }) =>
      !referencesReprisesV116.has(Number(id.match(/-pdf-(\d+)-v\d+$/)?.[1]))),
    ...receptionV116, casBulletinV116, ...marquagesV116, casMarquagesV116,
    casCutCutV116, casMarcheCutCutV116, ...matieresV116,
    ...cadencesV116, casWallautoV116, ...nomenclaturesV116, ...stocksV116,
  ],
}

const ancienneBanqueV117Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v117',
  units: evaluerQuestionsStructureesHistoriques(ancienneBanqueV116Publication.units),
}

const ancienneBanqueV118Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v118',
  units: evaluerEtapesHistoriquesV118(ancienneBanqueV117Publication.units),
}

const ancienneBanqueV119Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v119',
  units: evaluerFondationsHistoriquesV119(ancienneBanqueV118Publication.units),
}

const ancienneBanqueV120Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v120',
  units: evaluerServiceClientHistoriqueV120(ancienneBanqueV119Publication.units),
}

const ancienneBanqueV121Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v121',
  units: evaluerApprovisionnementHistoriqueV121(ancienneBanqueV120Publication.units),
}

const ancienneBanqueV122Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v122',
  units: evaluerStockageManutentionHistoriqueV122(ancienneBanqueV121Publication.units),
}

const ancienneBanqueV123Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v123',
  units: evaluerDistributionTransportsHistoriqueV123(ancienneBanqueV122Publication.units),
}

const ancienneBanqueV124Publication: LogistiquePublication = {
  revision: 'logistique-ancienne-banque-v124',
  units: evaluerFicoIctHistoriquesV124(ancienneBanqueV123Publication.units),
}

const resumesPremieresFondationsPublication: LogistiquePublication = {
  revision: 'logistique-resumes-fondations-v125',
  units: rewriteLogistiqueSummaries(ancienneBanqueV124Publication.units, resumesFondationsV125),
}

const resumesFondationsPublication: LogistiquePublication = {
  revision: 'logistique-resumes-fondations-v126',
  units: rewriteLogistiqueSummaries(resumesPremieresFondationsPublication.units, resumesFondationsV126),
}

const resumesPremiersServicesClientsPublication: LogistiquePublication = {
  revision: 'logistique-resumes-service-client-v127',
  units: rewriteLogistiqueSummaries(resumesFondationsPublication.units, resumesServiceClientV127),
}

const resumesServiceClientPublication: LogistiquePublication = {
  revision: 'logistique-resumes-service-client-v128',
  units: rewriteLogistiqueSummaries(resumesPremiersServicesClientsPublication.units, resumesServiceClientV128),
}

const resumesPremiersModulesApprovisionnementPublication: LogistiquePublication = {
  revision: 'logistique-resumes-approvisionnement-v129',
  units: rewriteLogistiqueSummaries(resumesServiceClientPublication.units, resumesApprovisionnementV129),
}

const resumesApprovisionnementPublication: LogistiquePublication = {
  revision: 'logistique-resumes-approvisionnement-v130',
  units: rewriteLogistiqueSummaries(resumesPremiersModulesApprovisionnementPublication.units, resumesApprovisionnementV130),
}

const resumesPremiersModulesStockagePublication: LogistiquePublication = {
  revision: 'logistique-resumes-stockage-manutention-v131',
  units: rewriteLogistiqueSummaries(resumesApprovisionnementPublication.units, resumesStockageManutentionV131),
}

const resumesStockageManutentionPublication: LogistiquePublication = {
  revision: 'logistique-resumes-stockage-manutention-v132',
  units: rewriteLogistiqueSummaries(resumesPremiersModulesStockagePublication.units, resumesStockageManutentionV132),
}

const resumesProductionPublication: LogistiquePublication = {
  revision: 'logistique-resumes-production-v133',
  units: rewriteLogistiqueSummaries(resumesStockageManutentionPublication.units, resumesProductionV133),
}

const resumesPremiersModulesDistributionPublication: LogistiquePublication = {
  revision: 'logistique-resumes-distribution-transports-v134',
  units: rewriteLogistiqueSummaries(resumesProductionPublication.units, resumesDistributionTransportsV134),
}

const resumesModesTransportPublication: LogistiquePublication = {
  revision: 'logistique-resumes-distribution-transports-v135',
  units: rewriteLogistiqueSummaries(resumesPremiersModulesDistributionPublication.units, resumesTransportsV135),
}

const resumesDistributionTransportsPublication: LogistiquePublication = {
  revision: 'logistique-resumes-distribution-transports-v136',
  units: rewriteLogistiqueSummaries(resumesModesTransportPublication.units, resumesFinDistributionV136),
}

const resumesFicoPublication: LogistiquePublication = {
  revision: 'logistique-resumes-fico-v137',
  units: rewriteLogistiqueSummaries(resumesDistributionTransportsPublication.units, resumesFicoV137),
}

const resumesIdentificationOutilsPublication: LogistiquePublication = {
  revision: 'logistique-resumes-ict-v138',
  units: rewriteLogistiqueSummaries(resumesFicoPublication.units, resumesIdentificationOutilsV138),
}

const resumesEntWordPublication: LogistiquePublication = {
  revision: 'logistique-resumes-ict-v139',
  units: rewriteLogistiqueSummaries(resumesIdentificationOutilsPublication.units, resumesEntWordV139),
}

const resumesIctPublication: LogistiquePublication = {
  revision: 'logistique-resumes-ict-v140',
  units: rewriteLogistiqueSummaries(resumesEntWordPublication.units, resumesBureautiqueControleV140),
}

const resumesIntegratePublication: LogistiquePublication = {
  revision: 'logistique-resumes-integrate-v141',
  units: rewriteLogistiqueSummaries(resumesIctPublication.units, resumesIntegrateV141),
}

function compareHistoryExamples(blocks: ReferenceBlock[]): ReferenceBlock[] {
  const before = blocks.find((block) => block.kind === 'image-row' && block.label === 'Chasser, transformer et consommer')
  const now = blocks.find((block) => block.kind === 'image-row' && block.label === 'Approvisionnement, production, distribution')
  if (before?.kind !== 'image-row' || now?.kind !== 'image-row' || before.cells.length !== now.cells.length) return blocks

  const comparison: ReferenceBlock = {
    kind: 'image-row',
    label: 'Activités logistiques avant et maintenant',
    headers: ['Avant', 'Maintenant'],
    cells: before.cells.flatMap((cell, index) => [cell, now.cells[index]!]),
  }
  const separateHeadings = ['Chasser, transformer, consommer', now.label]
  const separateIntroductions = [
    'Il y a de nombreuses années, le processus logistique aurait pu être représenté comme suit :',
    'La chaîne logistique moderne peut se représenter de la manière suivante :',
  ]
  return blocks.flatMap((block) => {
    if (block === before) return [comparison]
    if (block === now || (block.kind === 'heading' && separateHeadings.includes(block.text)) ||
      (block.kind === 'paragraph' && separateIntroductions.includes(block.text))) return []
    return [block]
  })
}

function arrangeLogistiqueObjectives(blocks: ReferenceBlock[]): ReferenceBlock[] {
  return blocks.map((block) => block.kind === 'list' && block.items[0] === '1. {g}Bonne marchandise{/g}' ? {
    kind: 'examples',
    marker: 'numeros',
    columns: 2,
    items: block.items.map((text) => text.replace(/^\d+\.\s+/, '')),
  } : block)
}

function illustrateFoundationSections(blocks: ReferenceBlock[],
  figures: Partial<Record<string, Extract<ReferenceBlock, { kind: 'image' }>>>): ReferenceBlock[] {
  return blocks.flatMap((block) => {
    const figure = block.kind === 'heading' ? figures[block.text] : undefined
    return figure ? [block, figure] : [block]
  })
}

function illustrateLogistiqueProcess(blocks: ReferenceBlock[]): ReferenceBlock[] {
  const process = '{g}Approvisionnement → Transport / Transbordement / Stockage → Production → Transport / Transbordement / Stockage → Distribution → Élimination{/g}'
  const chain: ReferenceBlock = {
    kind: 'image',
    src: '/assets/logistique/100/104/commun/log-104-chaine-processus-schema-v005.webp',
    alt: 'La chaîne va de l’approvisionnement à l’élimination des déchets, en passant par la production et la distribution. Entre ces étapes, on transporte, on transborde ou on stocke les marchandises et on échange des informations.',
    caption: 'Chaîne de processus de la logistique',
  }
  const revised = blocks.map((block) => block.kind === 'paragraph' && block.text === process ? chain : block)
  return illustrateFoundationSections(revised, {
    '4.6.1 Flux de marchandises — Prestataires de services': {
      kind: 'image',
      src: '/assets/logistique/100/104/commun/log-104-flux-prestataire-schema-v005.webp',
      alt: 'Les marchandises entrent, sont contrôlées et stockées, puis les commandes sont préparées et emballées avant la sortie.',
      caption: 'Flux de marchandises chez un prestataire de services',
    },
    '4.6.2 Flux de marchandises — Producteur': {
      kind: 'image',
      src: '/assets/logistique/100/104/commun/log-104-flux-producteur-schema-v005.webp',
      alt: 'De l’entrée des marchandises, le déplacement de stock mène à la première production, puis au stock intermédiaire, à la seconde production, au stock en aval et à la sortie des marchandises.',
      caption: 'Flux de marchandises chez un producteur',
    },
    '4.7 Tailles logistiques': {
      kind: 'image',
      src: '/assets/logistique/100/104/commun/log-104-tailles-logistiques-schema-v005.webp',
      alt: 'Le globe représente la macro-logistique. Une loupe montre la méta-logistique entre entreprises à l’échelle d’un territoire. Dans ce territoire, un cube représente la micro-logistique à l’intérieur d’un site.',
      caption: 'Les trois tailles logistiques',
    },
  })
}

function illustrateStorageConditions(blocks: ReferenceBlock[]): ReferenceBlock[] {
  return illustrateFoundationSections(blocks, {
    "5.4.4 L'humidité": {
      kind: 'image',
      src: '/assets/logistique/100/105/commun/log-105-humidite-photo-v005.webp',
      alt: 'Des cartons sur une palette sont protégés par une housse étanche près d’un quai où il pleut.',
      caption: 'Une housse étanche protège les cartons des projections d’eau.',
      logistiquePlacement: 'droite',
    },
    '5.5.4 La lumière': {
      kind: 'image',
      src: '/assets/logistique/100/105/commun/log-105-lumiere-photo-v005.webp',
      alt: 'Des bouteilles d’huile sont rangées dans une armoire ombragée, à l’écart de la lumière directe de la fenêtre.',
      caption: 'Les produits sensibles à la lumière sont stockés à l’abri du soleil.',
      logistiquePlacement: 'droite',
    },
    '5.5.5 Le vieillissement': {
      kind: 'image',
      src: '/assets/logistique/100/105/commun/log-105-vieillissement-photo-v005.webp',
      alt: 'Des bouteilles de vin sont rangées à l’horizontale dans des casiers en bois, dans une cave.',
      caption: 'Le vin peut mûrir en cave dans de bonnes conditions de stockage.',
      logistiquePlacement: 'droite',
    },
  })
}

const foundationTheoryLayouts: Partial<Record<string, (blocks: ReferenceBlock[]) => ReferenceBlock[]>> = {
  'log-101-theorie-source': compareHistoryExamples,
  'log-103-theorie-source': arrangeLogistiqueObjectives,
  'log-104-theorie-source': illustrateLogistiqueProcess,
  'log-105-theorie-source': illustrateStorageConditions,
}

const foundationLayoutsPublication: LogistiquePublication = {
  revision: 'logistique-mises-en-page-fondations-v142',
  units: resumesIntegratePublication.units.map((unit) => {
    if (unit.kind !== 'theorie') return unit
    const arrange = foundationTheoryLayouts[unit.id]
    if (!arrange) return unit
    return {
      ...unit,
      revision: `${unit.module}-mise-en-page-v005`,
      blocks: arrange(unit.blocks),
      summaryBlocks: unit.summaryBlocks && arrange(unit.summaryBlocks),
    }
  }),
}

function reviewPdfSections(blocks: ReferenceBlock[], module: string, additions?: TheoryAdditions,
  detailed?: TheoryAdditions): ReferenceBlock[] {
  const reviewed: ReferenceBlock[] = []
  let section = ''
  let preservationMethod = 0
  for (const block of blocks) {
    const number = block.kind === 'heading' ? /^(\d+(?:\.\d+)*)(?=[. –])/.exec(block.text)?.[1] : undefined
    if (number) {
      reviewed.push(...(additions?.[section] ?? []), ...(detailed?.[section] ?? []))
      section = number
    }
    if (module === '105' && section === '5.6' && block.kind === 'image-row') {
      reviewed.push({ ...block, cells: block.cells.map((cell) => ({ ...cell, caption: `5.6.${++preservationMethod} ${cell.caption}` })) })
    } else if (module === '206' && block.kind === 'paragraph' && block.text.startsWith("{g}Trois phases d'écoute active")) {
      reviewed.push({ kind: 'paragraph', text: 'Pour écouter activement, percevoir le message, vérifier son interprétation et répondre par une reformulation ou une question.' })
    } else if (module === '209' && block.kind === 'heading' && section === '9.1.2') {
      reviewed.push({ ...block, text: '9.1.1 Le droit de réclamation' })
    } else if (module === '309' && block.kind === 'paragraph' && block.text.includes('niveau de qualité{/g} (1–3')) {
      reviewed.push({ ...block, text: block.text.replace('niveau de qualité{/g} (1–3 ; plus bas = plus strict)', 'niveau de qualité{/g} (0,65, 1,50 ou 2,50 dans l’exemple)') })
    } else if (module === '407' && block.kind === 'paragraph' && block.text.startsWith('Sûr tant que')) {
      reviewed.push({ kind: 'paragraph', text: 'Le calcul des moments explique le basculement. Pour utiliser un chariot, respectez la plaque de capacité, la notice et les conditions de travail.' })
    } else if (module !== '309' || block.kind !== 'paragraph' || !block.text.startsWith('Ex. pratique (palette 980')) {
      reviewed.push(block)
    }
  }
  reviewed.push(...(additions?.[section] ?? []), ...(detailed?.[section] ?? []))
  return reviewed
}

function optionTheory(blocks: ReferenceBlock[], module: string, additions: TheoryAdditions, option: LogistiqueTheoryOption): ReferenceBlock[] {
  const [title, ...content] = reviewPdfSections(blocks, module, additions)
  return [
    ...(title ? [title] : []),
    { kind: 'note', text: `{g}CFC · ${logistiqueTheoryOptionLabels[option]}{/g}` },
    ...content,
  ]
}

const reviewedPdfPublication: LogistiquePublication = {
  revision: 'logistique-revue-pdf-v143',
  units: foundationLayoutsPublication.units.map((unit) => {
    if (unit.kind !== 'theorie') return unit
    const { module } = unit
    const additions = foundationsAndServiceAdditions[module] ?? procurementAdditions[module] ?? warehouseAndProductionAdditions[module]
    const detailed = procurementCompleteAdditions[module]
    const storageAdditions = module === '110' ? storageOptionFoundations : storageOptionProcurement[module] ?? storageOptionWarehouse[module]
    if (!additions && !detailed && !storageAdditions && module !== '105') return unit
    const blocks = reviewPdfSections(unit.blocks, module, additions, detailed)
    return {
      ...unit,
      revision: `${module}-revue-pdf-v143`,
      blocks,
      summaryBlocks: unit.summaryBlocks && reviewPdfSections(unit.summaryBlocks, module, additions),
      ...(storageAdditions && { optionBlocks: { 'option-stockage': optionTheory(blocks, module, storageAdditions, 'option-stockage') } }),
    }
  }),
}

const transportPdfPublication: LogistiquePublication = {
  revision: 'logistique-revue-pdf-transport-v144',
  units: [
    ...reviewedPdfPublication.units.map((unit): LogistiqueUnit => {
      if (unit.kind !== 'theorie') return unit
      const { module } = unit
      const common = transportAndOperationsAdditions[module]
      const storage = storageTransportAdditions[module]
      const distribution = postalDistributionAdditions[module]
      if (!common && !storage && !distribution) return unit
      const blocks = common ? reviewPdfSections(unit.blocks, module, common) : unit.blocks
      return {
        ...unit,
        revision: `${module}-revue-pdf-v144`,
        blocks,
        summaryBlocks: common && unit.summaryBlocks ? reviewPdfSections(unit.summaryBlocks, module, common) : unit.summaryBlocks,
        optionBlocks: {
          ...unit.optionBlocks,
          ...(storage && { 'option-stockage': optionTheory(blocks, module, storage, 'option-stockage') }),
          ...(distribution && { 'option-distribution': optionTheory(blocks, module, distribution, 'option-distribution') }),
        },
      }
    }),
    ...distribution617To621,
    ...distribution622To627,
  ],
}

const distributionFalcPublication: LogistiquePublication = {
  revision: 'logistique-distribution-falc-v145',
  units: transportPdfPublication.units.map((unit): LogistiqueUnit => {
    if (unit.kind !== 'theorie' || !distributionIllustrations[unit.module]) return unit
    const { module } = unit
    const revision = `${module}-distribution-v145`
    const option = unit.optionBlocks?.['option-distribution']
    const additions = postalDistributionAdditions[module]
    if (option && additions && unit.summaryBlocks) {
      const complete = illustrateDistribution(module, option)
      const summary = optionTheory(unit.summaryBlocks, module, additions, 'resume-distribution')
      return {
        ...unit, revision,
        optionBlocks: {
          ...unit.optionBlocks,
          'option-distribution': complete,
          'resume-distribution': illustrateDistribution(module, summary),
        },
        falcBlocks: { CFC: distributionFalc(module, complete) },
      }
    }
    const blocks = illustrateDistribution(module, unit.blocks)
    return {
      ...unit, revision, blocks,
      summaryBlocks: summarizeDistribution(blocks, unit.summaryBlocks ?? []),
      falcBlocks: { CFC: distributionFalc(module, blocks) },
    }
  }),
}

const allTheoryFalcPublication: LogistiquePublication = {
  revision: 'logistique-theorie-falc-v146',
  units: distributionFalcPublication.units.map(addLogistiqueFalc),
}

const illustratedFalcPublication: LogistiquePublication = {
  revision: 'logistique-falc-illustrations-v147',
  units: allTheoryFalcPublication.units.map(illustrateFalc),
}

const updatedExerciseSections: Partial<Record<string, Record<string, string>>> = {
  '101': {
    'Chasser, transformer, consommer': '1.1 Activités logistiques',
    'Approvisionnement, production, distribution': '1.1 Activités logistiques',
  },
  '209': { 'Différence plainte / réclamation': '9.1.1 Le droit de réclamation' },
}

const operationsPhotoChoicesPublication: LogistiquePublication = {
  revision: 'logistique-qcm-photos-v148',
  units: [...illustratedFalcPublication.units.map((unit) => {
    const section = 'theorySection' in unit && unit.theorySection
      ? updatedExerciseSections[unit.module]?.[unit.theorySection]
      : undefined
    return section ? { ...unit, theorySection: section } : unit
  }), ...logistiqueOperationsPhotoChoices],
}

const diagramCoveragePublication: LogistiquePublication = {
  revision: 'logistique-schemas-transversaux-v148',
  units: operationsPhotoChoicesPublication.units.map(completeLogistiqueDiagrams),
}

const spatialPilotsPublication: LogistiquePublication = {
  revision: LOGISTIQUE_PLANS_3D_REVISION,
  units: [...diagramCoveragePublication.units, ...logistiquePilotes3D],
}

const spatialModulesPublication: LogistiquePublication = {
  revision: LOGISTIQUE_PLANS_3D_MODULES_REVISION,
  units: [...spatialPilotsPublication.units, ...logistiquePlans3DModules],
}

function reviewQuestions(
  publication: LogistiquePublication,
  revision: string,
  questions: Readonly<Record<string, { normal: string; falc: string; theorySection: string; answer?: string; markers?: readonly number[] }>>,
): LogistiquePublication {
  return {
    revision,
    units: publication.units.map(unit => {
      if (unit.kind !== 'verification' || !Object.hasOwn(questions, unit.id)) return unit
      const { normal, falc, answer, theorySection, markers } = questions[unit.id]!
      // Les tableaux, les QCM et les questions évaluées conservent leur corrigé et leur barème.
      return {
        ...unit, revision, prompt: normal, wording: { normal, falc }, answer: answer ?? unit.answer, theorySection,
        ...(markers && unit.photoTask && { photoTask: { ...unit.photoTask, markers } }),
      }
    }),
  }
}

const pilotPublication = reviewQuestions(spatialModulesPublication, 'logistique-verifications-pilotes-v151', pilotQuestions)
// La mise en page illustrée repart du texte par notion, avant les rubriques de la v152.
const illustratedCoursePublication: LogistiquePublication = {
  revision: 'logistique-falc-illustre-v153',
  units: pilotPublication.units.map(unit => unit.kind === 'theorie' ? { ...unit, falcLayout: 'illustre' } : unit),
}

const foundationPublication = reviewQuestions(illustratedCoursePublication, 'logistique-verifications-bases-v154', foundationQuestions)
const flowPublication = reviewQuestions(foundationPublication, 'logistique-verifications-flux-v155', flowQuestions)

const decisions = practicePublication(flowPublication)
const officePublication: LogistiquePublication = {
  revision: 'logistique-bureautique-falc-v157',
  units: decisions.units.map(unit => unit.kind === 'theorie' && /^80[4-8]$/.test(unit.module)
    ? { ...unit, falcLayout: 'bureautique' } : unit),
}

export const logistiquePublications: readonly LogistiquePublication[] = [
  { revision: 'logistique-initiale', units: [] },
  { revision: 'logistique-105-v001', units: module105 },
  { revision: 'logistique-101-v001', units: [...module101, ...module105] },
  { revision: 'logistique-102-v001', units: [...module101, ...module102, ...module105] },
  { revision: 'logistique-308-v001', units: [...module101, ...module102, ...module105, ...module308] },
  { revision: 'logistique-613-v001', units: [...module101, ...module102, ...module105, ...module308, ...module613] },
  { revision: 'logistique-805-v001', units: [...module101, ...module102, ...module105, ...module308, ...module613, ...module805] },
  { revision: 'logistique-902-v001', units: [...module101, ...module102, ...module105, ...module308, ...module613, ...module805, ...module902] },
  {
    revision: 'logistique-103-104-v001',
    units: [...module101, ...module102, ...module103, ...module104, ...module105, ...module308, ...module613, ...module805, ...module902],
  },
  {
    revision: 'logistique-100-v001',
    units: [
      ...module100, ...module101, ...module102, ...module103, ...module104,
      ...module105, ...module308, ...module613, ...module805, ...module902,
    ],
  },
  {
    revision: 'logistique-106-107-108-v001',
    units: [
      ...module100, ...module101, ...module102, ...module103, ...module104,
      ...module105, ...module106, ...module107, ...module108, ...module308,
      ...module613, ...module805, ...module902,
    ],
  },
  {
    revision: 'logistique-109-110-v001',
    units: [
      ...module100, ...module101, ...module102, ...module103, ...module104,
      ...module105, ...module106, ...module107, ...module108, ...module109,
      ...module110, ...module308, ...module613, ...module805, ...module902,
    ],
  },
  serviceClientPublication,
  illustratedPublication,
  serviceOrganisationPublication,
  serviceCommunicationPublication,
  publication_207_208_209_v001,
  publication_301_302_303_v001,
  publication_304_305_306_307_309_310_311_312_v001,
  publication_401_402_403_404_405_406_407_408_409_410_v001,
  publication_501_502_503_504_505_506_v001,
  publication_601_602_603_604_605_606_v001,
  publication_607_608_609_610_611_612_v001,
  publication_614_615_616_v001,
  publication_701_702_703_704_705_v001,
  publication_801_802_803_804_v001,
  publication_806_807_808_809_v001,
  publication_901_v001,
  firstPhotoPublication,
  foundationPhotoPublication,
  publication_service_client_v002,
  publication_approvisionnement_v002,
  publication_stockage_v002,
  publication_production_v002,
  publication_distribution_v002,
  publication_fico_v002,
  publication_ict_v002,
  publication_projets_v002,
  foundationExercisePublication,
  serviceClientExercisePublication,
  historyIllustrationPublication,
  foundationsAndServiceIllustrations,
  procurementAndStorageIllustrations,
  productionAndDistributionIllustrations,
  financeDigitalAndProjectsIllustrations,
  foundationsAndServiceMathPublication,
  procurementExercisePublication,
  storageExercisePublication,
  productionExercisePublication,
  distributionExercisePublication,
  financialExercisePublication,
  informatiqueExercisePublication,
  projectsExercisePublication,
  foundationsExercisePublication,
  customerServiceExercisePublication,
  procurementTargetsExercisePublication,
  palletSupportsTheoryPublication,
  supportsGlossariesPublication,
  gapExercisesPublication,
  illustratedGlossariesPublication,
  tableExercisesPublication,
  palletAndStoragePublication,
  acquisitionExercisesPublication,
  storageArrangementsPublication,
  glossaryTablesPublication,
  historyMapsPublication,
  illustratedObjectivesPublication,
  responseExercisesPublication,
  choiceExercisesPublication,
  documentExercisesPublication,
  matchingExercisesPublication,
  complementaryFormatsPublication,
  mixedCasesPublication,
  processExercisesPublication,
  chartExercisesPublication,
  applicationExercisesPublication,
  illustratedStockagePublication,
  illustratedProductionPublication,
  illustratedDistributionPublication,
  photoExercisesPublication,
  independentSupportPhotosPublication,
  clearWordingPublication,
  clearMathsWordingPublication,
  clearVerificationWordingPublication,
  clearFoundationWordingPublication,
  clearCapacityWordingPublication,
  distributionChannelsPublication,
  visualExercisesPublication,
  postalIllustrationsPublication,
  illustratedHazardsPublication,
  guidedDigitalPublication,
  illustratedRoadTransportPublication,
  illustratedRailTransportPublication,
  clearTransportDigitalWordingPublication,
  hazardPictogramExercisesPublication,
  clearSupplyChainWordingPublication,
  clearObjectivesWordingPublication,
  illustratedGoodsPublication,
  illustratedWarehouseSafetyPublication,
  illustratedWarehouseOrganisationPublication,
  clearProcessWordingPublication,
  illustratedAirTransportPublication,
  photoChoicesPublication,
  clearMeasurementsWordingPublication,
  illustratedNavigationPublication,
  sharedGlossaryPhotosPublication,
  illustratedCombinedTransportPublication,
  illustratedPreparationAndRoutePublication,
  illustratedServiceAndDepositPublication,
  illustratedSortingAndDistributionPublication,
  illustratedDistributionListsPublication,
  illustratedInventoryPublication,
  illustratedCostsAndPersonnelPublication,
  illustratedIndicatorsAndProfitabilityPublication,
  illustratedInventoryAndFinanceListsPublication,
  clearInventoryAndFinanceWordingPublication,
  illustratedIdentificationPublication,
  illustratedDigitalWorkPublication,
  illustratedOfficeExamplesPublication,
  illustratedComputingListsPublication,
  clearComputingWordingPublication,
  clearProjectWordingPublication,
  illustratedProjectsPublication,
  illustratedFoundationListsPublication,
  illustratedServiceListsPublication,
  illustratedProcurementListsPublication,
  illustratedStorageListsPublication,
  clearGoodsWordingPublication,
  clearWasteWordingPublication,
  clearEnvironmentDataStockWordingPublication,
  clearRelationTeamWordingPublication,
  clearMarketCommunicationWordingPublication,
  clearSalesSupportWordingPublication,
  illustratedFoundationChaptersPublication,
  ancienneBanquePublication,
  ancienneBanqueV080Publication,
  ancienneBanqueV081Publication,
  ancienneBanqueV082Publication,
  ancienneBanqueV083Publication,
  ancienneBanqueV084Publication,
  ancienneBanqueV085Publication,
  ancienneBanqueV086Publication,
  ancienneBanqueV087Publication,
  ancienneBanqueV088Publication,
  ancienneBanqueV089Publication,
  ancienneBanqueV090Publication,
  ancienneBanqueV091Publication,
  ancienneBanqueV093Publication,
  ancienneBanqueV094Publication,
  ancienneBanqueV095Publication,
  ancienneBanqueV096Publication,
  ancienneBanqueV097Publication,
  ancienneBanqueV098Publication,
  ancienneBanqueV099Publication,
  ancienneBanqueV100Publication,
  ancienneBanqueV101Publication,
  clearProcurementWordingPublication,
  clearStorageWordingPublication,
  clearProductionWordingPublication,
  clearDistributionWordingPublication,
  illustratedChapters100To400Publication,
  illustratedChapters500To900Publication,
  ancienneBanqueV108Publication,
  ancienneBanqueV109Publication,
  ancienneBanqueV110Publication,
  ancienneBanqueV111Publication,
  ancienneBanqueV112Publication,
  ancienneBanqueV113Publication,
  entrainementsReceptionProductionV114Publication,
  photoChoicesV115Publication,
  ancienneBanqueV116Publication,
  ancienneBanqueV117Publication,
  ancienneBanqueV118Publication,
  ancienneBanqueV119Publication,
  ancienneBanqueV120Publication,
  ancienneBanqueV121Publication,
  ancienneBanqueV122Publication,
  ancienneBanqueV123Publication,
  ancienneBanqueV124Publication,
  resumesPremieresFondationsPublication,
  resumesFondationsPublication,
  resumesPremiersServicesClientsPublication,
  resumesServiceClientPublication,
  resumesPremiersModulesApprovisionnementPublication,
  resumesApprovisionnementPublication,
  resumesPremiersModulesStockagePublication,
  resumesStockageManutentionPublication,
  resumesProductionPublication,
  resumesPremiersModulesDistributionPublication,
  resumesModesTransportPublication,
  resumesDistributionTransportsPublication,
  resumesFicoPublication,
  resumesIdentificationOutilsPublication,
  resumesEntWordPublication,
  resumesIctPublication,
  resumesIntegratePublication,
  foundationLayoutsPublication,
  reviewedPdfPublication,
  transportPdfPublication,
  distributionFalcPublication,
  allTheoryFalcPublication,
  illustratedFalcPublication,
  operationsPhotoChoicesPublication,
  diagramCoveragePublication,
  spatialPilotsPublication,
  spatialModulesPublication,
  pilotPublication,
  { revision: 'logistique-theorie-pratique-v152', units: pilotPublication.units.map(guidedLogistiqueTheory) },
  illustratedCoursePublication,
  foundationPublication,
  flowPublication,
  decisions,
  officePublication,
]

export const currentLogistiquePublication = logistiquePublications[logistiquePublications.length - 1]!

export function logistiquePublication(revision?: string): LogistiquePublication | undefined {
  return revision ? logistiquePublications.find((entry) => entry.revision === revision) : currentLogistiquePublication
}
