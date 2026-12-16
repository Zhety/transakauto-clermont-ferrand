-- Relevés de commissionnement (page « Commissions » de l'espace agence) :
-- comparaison de la règle actuelle (40 % de la marge), du relevé « suivant
-- tableau TSK » et de la variante « 40 % après Leboncoin et leads ».
--
-- Trois réglages dans `agency_settings` (modifiables depuis la page) :
--   commission_sellers_count : nombre de vendeurs entre lesquels se partage le pack Leboncoin
--   leboncoin_pack_ht        : pack vitrine Leboncoin mensuel, HT
--   lead_price_ht            : prix HT d'un lead commercial
-- Les leads affectés à un commercial sont comptés depuis le tableau des leads ;
-- une saisie manuelle se range sous la clé `commission_leads:<AAAA-MM>:<commercial>`.
--
-- Valeurs de l'agence de Clermont-Ferrand (Théo, 16/12/2026) : 3 commerciaux,
-- pack Leboncoin 4 423 € HT, lead 30 € HT.

insert into public.agency_settings (key, value) values
  ('commission_sellers_count', '3'),
  ('leboncoin_pack_ht', '4423'),
  ('lead_price_ht', '30')
on conflict (key) do nothing;
